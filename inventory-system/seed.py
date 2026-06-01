"""
Sample data seed script.
Run: python seed.py
Requires the backend to be running and DATABASE_URL set.
"""
import os
import sys
import requests

BASE = os.environ.get("API_BASE", "http://localhost:8000/api/v1")

PRODUCTS = [
    {"name": "Wireless Mouse", "sku": "WM-001", "price": 29.99, "quantity_in_stock": 150},
    {"name": "Mechanical Keyboard", "sku": "KB-001", "price": 89.99, "quantity_in_stock": 75},
    {"name": "USB-C Hub", "sku": "HUB-001", "price": 49.99, "quantity_in_stock": 3},
    {"name": "27\" Monitor", "sku": "MON-001", "price": 349.99, "quantity_in_stock": 20},
    {"name": "Laptop Stand", "sku": "LS-001", "price": 39.99, "quantity_in_stock": 2},
    {"name": "Webcam HD", "sku": "CAM-001", "price": 79.99, "quantity_in_stock": 0},
    {"name": "Noise Cancelling Headset", "sku": "HEAD-001", "price": 199.99, "quantity_in_stock": 45},
    {"name": "Desk Lamp", "sku": "LAMP-001", "price": 24.99, "quantity_in_stock": 80},
]

CUSTOMERS = [
    {"full_name": "Alice Johnson", "email": "alice@example.com", "phone_number": "+1-555-0101"},
    {"full_name": "Bob Smith", "email": "bob@example.com", "phone_number": "+1-555-0102"},
    {"full_name": "Carol White", "email": "carol@example.com", "phone_number": "+1-555-0103"},
    {"full_name": "David Lee", "email": "david@example.com", "phone_number": "+1-555-0104"},
]


def seed():
    print(f"Seeding data against: {BASE}\n")

    # Products
    product_ids = []
    for p in PRODUCTS:
        r = requests.post(f"{BASE}/products", json=p)
        if r.status_code == 201:
            product_ids.append(r.json()["id"])
            print(f"  ✓ Product: {p['name']}")
        else:
            print(f"  ✗ Product {p['name']}: {r.json()}")

    # Customers
    customer_ids = []
    for c in CUSTOMERS:
        r = requests.post(f"{BASE}/customers", json=c)
        if r.status_code == 201:
            customer_ids.append(r.json()["id"])
            print(f"  ✓ Customer: {c['full_name']}")
        else:
            print(f"  ✗ Customer {c['full_name']}: {r.json()}")

    # Sample orders
    if customer_ids and len(product_ids) >= 3:
        orders = [
            {"customer_id": customer_ids[0], "items": [
                {"product_id": product_ids[0], "quantity": 2},
                {"product_id": product_ids[1], "quantity": 1},
            ]},
            {"customer_id": customer_ids[1], "items": [
                {"product_id": product_ids[3], "quantity": 1},
            ]},
        ]
        for o in orders:
            r = requests.post(f"{BASE}/orders", json=o)
            if r.status_code == 201:
                data = r.json()
                print(f"  ✓ Order #{data['id']} total=${data['total_amount']}")
            else:
                print(f"  ✗ Order: {r.json()}")

    print("\nSeeding complete!")


if __name__ == "__main__":
    seed()
