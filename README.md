# Zecser Business — Full Stack Company Website

A professional company website with admin dashboard built with **React** + **Django REST Framework**.

---

## Project Structure

```
companysite/
├── zecser-backend/     # Django REST API
│   ├── api/            # Models, views, serializers, URLs
│   ├── config/         # Django settings, main URLs
│   ├── seed.py         # Demo data seeder
│   └── requirements.txt
└── zecser-frontend/    # React app
    └── src/
        ├── api/        # Axios client
        ├── components/ # Navbar, Footer, Loading
        ├── context/    # AuthContext (JWT)
        └── pages/
            ├── Home, About, Services, Contact, Clients
            └── admin/  # Login, Dashboard, Staff, Company, Messages
```

---

## Quick Start

### 1. Backend (Django)

```bash
cd zecser-backend

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Seed demo data (creates admin user + sample data)
python seed.py

# Start server
python manage.py runserver
```

Backend runs at: **http://localhost:8000**

### 2. Frontend (React)

```bash
cd zecser-frontend

npm install
npm start
```

Frontend runs at: **http://localhost:3000**

---

## Admin Dashboard

- URL: **http://localhost:3000/admin/login**
- Username: `admin`
- Password: `admin123`

### Admin Features:
- ✅ Staff Management (Add / Edit / Delete)
- ✅ Company Info (View / Edit)
- ✅ Contact Messages (View / Reply)
- ✅ JWT Authentication

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/company/` | Public | Get company info |
| GET | `/api/staff/` | Public | Get all staff |
| POST | `/api/contact/` | Public | Submit contact form |
| POST | `/api/token/` | — | Get JWT token |
| POST | `/api/token/refresh/` | — | Refresh JWT token |
| GET/POST | `/api/admin/staff/` | JWT | List/create staff |
| GET/PUT/DELETE | `/api/admin/staff/<id>/` | JWT | Staff detail |
| GET/POST | `/api/admin/company/` | JWT | Company info |
| GET | `/api/admin/messages/` | JWT | Contact messages |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Styling | Custom CSS (no external UI library) |
| Backend | Django 6, Django REST Framework |
| Auth | JWT (djangorestframework-simplejwt) |
| Database | SQLite (dev) / PostgreSQL (prod) |
| CORS | django-cors-headers |

---

## Production Notes

1. Change `SECRET_KEY` in `config/settings.py`
2. Set `DEBUG = False`
3. Configure PostgreSQL in `DATABASES`
4. Set `CORS_ALLOW_ALL_ORIGINS = False` and specify allowed origins
5. Run `python manage.py collectstatic`
