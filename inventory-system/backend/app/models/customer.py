"""
Customer SQLAlchemy model.
"""
from sqlalchemy import Column, Integer, String, UniqueConstraint
from sqlalchemy.orm import relationship
from app.database import Base


class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False, unique=True, index=True)
    phone_number = Column(String(30), nullable=True)

    # Relationships
    orders = relationship("Order", back_populates="customer")

    __table_args__ = (
        UniqueConstraint("email", name="uq_customer_email"),
    )

    def __repr__(self):
        return f"<Customer id={self.id} email={self.email}>"
