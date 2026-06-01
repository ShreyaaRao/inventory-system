"""
Customer CRUD service layer.
"""
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from typing import List, Optional
from app.models.customer import Customer
from app.schemas.customer import CustomerCreate
from app.core.exceptions import NotFoundError, ConflictError
from app.core.logging import logger


def get_customer(db: Session, customer_id: int) -> Customer:
    customer = db.query(Customer).filter(Customer.id == customer_id).first()
    if not customer:
        raise NotFoundError("Customer", customer_id)
    return customer


def get_customers(db: Session, skip: int = 0, limit: int = 100) -> List[Customer]:
    return db.query(Customer).offset(skip).limit(limit).all()


def get_customer_by_email(db: Session, email: str) -> Optional[Customer]:
    return db.query(Customer).filter(Customer.email == email.lower()).first()


def create_customer(db: Session, data: CustomerCreate) -> Customer:
    if get_customer_by_email(db, data.email):
        raise ConflictError(f"Customer with email '{data.email}' already exists.")
    customer = Customer(**data.model_dump())
    db.add(customer)
    try:
        db.commit()
        db.refresh(customer)
        logger.info(f"Created customer id={customer.id} email={customer.email}")
    except IntegrityError:
        db.rollback()
        raise ConflictError(f"Customer with email '{data.email}' already exists.")
    return customer


def delete_customer(db: Session, customer_id: int) -> None:
    customer = get_customer(db, customer_id)
    db.delete(customer)
    db.commit()
    logger.info(f"Deleted customer id={customer_id}")


def count_customers(db: Session) -> int:
    return db.query(Customer).count()
