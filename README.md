# Nexus – Investor & Entrepreneur Collaboration Platform

Full-stack collaboration platform connecting entrepreneurs and investors with meetings, video calls, documents, and payments.

## Stack

- **Frontend**: React, Vite, Tailwind CSS, React Router, Axios, Socket.IO
- **Backend**: Node.js, Express, MongoDB, JWT, Socket.IO, WebRTC, Stripe, AWS S3

## Quick Start

### Backend

```bash
cd backend
cp .env.example .env
# Set MONGODB_URI
npm install
npm run seed
npm run dev
```

API: http://localhost:5000  
Swagger: http://localhost:5000/api/docs

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App: http://localhost:5173

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Entrepreneur | sarah@techwave.io | Password123 |
| Investor | michael@vcinnovate.com | Password123 |

## Documentation

- [Frontend Analysis](docs/frontend-analysis.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- [System Architecture](docs/SYSTEM_ARCHITECTURE.md)
- [Postman Collection](docs/Nexus-API.postman_collection.json)

## Deployment

- Frontend → Vercel (`frontend/vercel.json`)
- Backend → Render (`backend/render.yaml`)
