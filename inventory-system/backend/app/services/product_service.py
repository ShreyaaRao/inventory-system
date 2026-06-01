"""
Product CRUD service layer.
"""
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List, Optional
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate
from app.core.exceptions import NotFoundError, ConflictError
from app.core.logging import logger


def get_product(db: Session, product_id: int) -> Product:
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise NotFoundError("Product", product_id)
    return product


def get_products(db: Session, skip: int = 0, limit: int = 100) -> List[Product]:
    return db.query(Product).offset(skip).limit(limit).all()


def get_product_by_sku(db: Session, sku: str) -> Optional[Product]:
    return db.query(Product).filter(Product.sku == sku).first()


def create_product(db: Session, data: ProductCreate) -> Product:
    if get_product_by_sku(db, data.sku):
        raise ConflictError(f"Product with SKU '{data.sku}' already exists.")
    product = Product(**data.model_dump())
    db.add(product)
    try:
        db.commit()
        db.refresh(product)
        logger.info(f"Created product id={product.id} sku={product.sku}")
    except IntegrityError:
        db.rollback()
        raise ConflictError(f"Product with SKU '{data.sku}' already exists.")
    return product


def update_product(db: Session, product_id: int, data: ProductUpdate) -> Product:
    product = get_product(db, product_id)
    updates = data.model_dump(exclude_unset=True)
    if "sku" in updates and updates["sku"] != product.sku:
        if get_product_by_sku(db, updates["sku"]):
            raise ConflictError(f"Product with SKU '{updates['sku']}' already exists.")
    for field, value in updates.items():
        setattr(product, field, value)
    try:
        db.commit()
        db.refresh(product)
        logger.info(f"Updated product id={product_id}")
    except IntegrityError:
        db.rollback()
        raise ConflictError("SKU conflict during update.")
    return product


def delete_product(db: Session, product_id: int) -> None:
    product = get_product(db, product_id)
    db.delete(product)
    db.commit()
    logger.info(f"Deleted product id={product_id}")


def count_products(db: Session) -> int:
    return db.query(Product).count()


def get_low_stock_products(db: Session, threshold: int = 5) -> List[Product]:
    return db.query(Product).filter(Product.quantity_in_stock < threshold).all()
