"""
Dashboard API router — summary statistics.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.dashboard import DashboardStats
from app.services import product_service, customer_service, order_service

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/", response_model=DashboardStats)
def get_dashboard(db: Session = Depends(get_db)):
    """Return high-level stats for the dashboard."""
    return DashboardStats(
        total_products=product_service.count_products(db),
        total_customers=customer_service.count_customers(db),
        total_orders=order_service.count_orders(db),
        low_stock_products=product_service.get_low_stock_products(db, threshold=5),
    )
