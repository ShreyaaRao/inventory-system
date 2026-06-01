"""
Product SQLAlchemy model.
"""
from sqlalchemy import Column, Integer, String, Numeric, CheckConstraint, UniqueConstraint
from sqlalchemy.orm import relationship
from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    sku = Column(String(100), nullable=False, unique=True, index=True)
    price = Column(Numeric(10, 2), nullable=False)
    quantity_in_stock = Column(Integer, nullable=False, default=0)

    # Relationships
    order_items = relationship("OrderItem", back_populates="product")

    __table_args__ = (
        CheckConstraint("price > 0", name="check_price_positive"),
        CheckConstraint("quantity_in_stock >= 0", name="check_quantity_non_negative"),
        UniqueConstraint("sku", name="uq_product_sku"),
    )

    def __repr__(self):
        return f"<Product id={self.id} sku={self.sku}>"
