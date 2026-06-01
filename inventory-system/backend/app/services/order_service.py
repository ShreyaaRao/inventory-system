"""
Order CRUD service layer with inventory management.
"""
from sqlalchemy.orm import Session, joinedload
from typing import List
from decimal import Decimal
from app.models.order import Order, OrderItem
from app.models.product import Product
from app.schemas.order import OrderCreate
from app.services.customer_service import get_customer
from app.services.product_service import get_product
from app.core.exceptions import NotFoundError, InsufficientStockError
from app.core.logging import logger


def get_order(db: Session, order_id: int) -> Order:
    order = (
        db.query(Order)
        .options(
            joinedload(Order.customer),
            joinedload(Order.items).joinedload(OrderItem.product),
        )
        .filter(Order.id == order_id)
        .first()
    )
    if not order:
        raise NotFoundError("Order", order_id)
    return order


def get_orders(db: Session, skip: int = 0, limit: int = 100) -> List[Order]:
    return (
        db.query(Order)
        .options(
            joinedload(Order.customer),
            joinedload(Order.items).joinedload(OrderItem.product),
        )
        .order_by(Order.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def create_order(db: Session, data: OrderCreate) -> Order:
    # Validate customer exists
    get_customer(db, data.customer_id)

    total = Decimal("0")
    resolved_items = []

    # Validate products and check stock
    for item in data.items:
        product = get_product(db, item.product_id)
        if product.quantity_in_stock < item.quantity:
            raise InsufficientStockError(product.name, product.quantity_in_stock, item.quantity)
        resolved_items.append((product, item.quantity))
        total += Decimal(str(product.price)) * item.quantity

    # Create order
    order = Order(customer_id=data.customer_id, total_amount=total)
    db.add(order)
    db.flush()  # Get order ID without committing

    # Create order items and reduce stock
    for product, quantity in resolved_items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=product.id,
            quantity=quantity,
            unit_price=product.price,
        )
        db.add(order_item)
        product.quantity_in_stock -= quantity

    db.commit()
    db.refresh(order)
    logger.info(f"Created order id={order.id} total={order.total_amount}")

    # Return with full relations loaded
    return get_order(db, order.id)


def delete_order(db: Session, order_id: int) -> None:
    order = get_order(db, order_id)
    db.delete(order)
    db.commit()
    logger.info(f"Deleted order id={order_id}")


def count_orders(db: Session) -> int:
    return db.query(Order).count()
