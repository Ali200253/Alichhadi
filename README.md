# Backend (server)

This folder contains a minimal Express + Sequelize backend for the project.

Quick start

1. Copy `.env.example` to `.env` and fill DB and JWT values.
2. From `server` run:

```bash
npm install
npm run dev
```

Endpoints
- GET / -> health check
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- CRUD /api/orders (protected)
