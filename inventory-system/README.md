# InvenTrack — Inventory & Order Management System

A production-ready full-stack application for managing products, customers, and orders, built with **FastAPI**, **React**, **PostgreSQL**, and **Docker**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python 3.12, FastAPI, SQLAlchemy, Alembic, Pydantic |
| Frontend | React 18, Material UI, Axios, React Router |
| Database | PostgreSQL 16 |
| Containerization | Docker, Docker Compose |

---

## Project Structure

```
inventory-system/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app entry point
│   │   ├── database.py          # SQLAlchemy engine + session
│   │   ├── models/              # SQLAlchemy ORM models
│   │   ├── schemas/             # Pydantic request/response schemas
│   │   ├── routers/             # API route handlers
│   │   ├── services/            # Business logic / CRUD
│   │   └── core/                # Config, logging, exceptions
│   ├── alembic/                 # Database migrations
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/               # Page-level components
│   │   ├── services/            # API service layer (axios)
│   │   ├── context/             # React Context (global state)
│   │   └── routes/              # React Router config
│   ├── Dockerfile               # Multi-stage nginx build
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── seed.py                      # Sample data seed script
└── README.md
```

---

## Quick Start (Docker — Recommended)

### Prerequisites
- Docker 24+
- Docker Compose v2

### 1. Clone & configure environment

```bash
git clone <your-repo-url>
cd inventory-system

# Copy and edit environment variables
cp .env.example .env
```

### 2. Build and start all services

```bash
docker compose up --build
```

This will:
- Start PostgreSQL and wait for it to be healthy
- Run Alembic migrations automatically
- Start the FastAPI backend on port **8000**
- Build the React app and serve it via nginx on port **3000**

### 3. Open the app

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Docs (Swagger) | http://localhost:8000/docs |
| API Docs (ReDoc) | http://localhost:8000/redoc |

### 4. Seed sample data (optional)

```bash
pip install requests
python seed.py
```

---

## Local Development (Without Docker)

### Backend

```bash
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env — set DATABASE_URL to your local PostgreSQL instance

# Run migrations
alembic upgrade head

# Start development server
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# REACT_APP_API_URL=http://localhost:8000/api/v1

# Start development server
npm start
```

---

## API Endpoints

### Products
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/products` | List all products |
| POST | `/api/v1/products` | Create product |
| GET | `/api/v1/products/{id}` | Get product by ID |
| PUT | `/api/v1/products/{id}` | Update product |
| DELETE | `/api/v1/products/{id}` | Delete product |

### Customers
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/customers` | List all customers |
| POST | `/api/v1/customers` | Create customer |
| GET | `/api/v1/customers/{id}` | Get customer by ID |
| DELETE | `/api/v1/customers/{id}` | Delete customer |

### Orders
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/orders` | List all orders |
| POST | `/api/v1/orders` | Create order |
| GET | `/api/v1/orders/{id}` | Get order by ID |
| DELETE | `/api/v1/orders/{id}` | Delete order |

### Dashboard
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/dashboard` | Stats + low stock products |

---

## API Request Examples

### Create a Product
```bash
curl -X POST http://localhost:8000/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Mouse",
    "sku": "WM-001",
    "price": 29.99,
    "quantity_in_stock": 100
  }'
```

### Create an Order
```bash
curl -X POST http://localhost:8000/api/v1/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_id": 1,
    "items": [
      {"product_id": 1, "quantity": 2},
      {"product_id": 2, "quantity": 1}
    ]
  }'
```

### Get Dashboard Stats
```bash
curl http://localhost:8000/api/v1/dashboard
```

---

## Business Rules

- **SKU** must be unique per product
- **Price** must be positive
- **Stock quantity** cannot go negative
- **Customer email** must be unique and valid
- Orders automatically **reduce inventory** on creation
- Orders are **rejected** if stock is insufficient
- Order **total is calculated** automatically from unit prices

---

## Deployment

### Backend → Render

1. Push `backend/` to a GitHub repo (or the whole monorepo)
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables:
   ```
   DATABASE_URL=<your-render-postgres-url>
   SECRET_KEY=<long-random-string>
   ALLOWED_ORIGINS=https://your-frontend.vercel.app
   ```
5. Create a **PostgreSQL** database on Render and link it

### Frontend → Vercel

1. Push `frontend/` to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Set:
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
4. Add environment variable:
   ```
   REACT_APP_API_URL=https://your-backend.onrender.com/api/v1
   ```
5. Deploy

---

## Database Migrations

```bash
# Create a new migration after model changes
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head

# Rollback one step
alembic downgrade -1
```

---

## Environment Variables Reference

### Backend
| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | — | PostgreSQL connection string |
| `SECRET_KEY` | `changeme` | App secret key |
| `DEBUG` | `True` | Enable debug mode |
| `ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated CORS origins |

### Frontend
| Variable | Default | Description |
|---|---|---|
| `REACT_APP_API_URL` | `http://localhost:8000/api/v1` | Backend API base URL |
