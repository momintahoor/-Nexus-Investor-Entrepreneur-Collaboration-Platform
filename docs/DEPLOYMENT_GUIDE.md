# Deployment Guide

## Prerequisites

- MongoDB Atlas cluster
- Stripe test API keys
- AWS S3 bucket (optional; local fallback in dev)
- Vercel account (frontend)
- Render account (backend)

## Backend (Render)

1. Push `backend/` to GitHub
2. Create new Web Service on Render
3. Set root directory to `backend`
4. Build: `npm install`
5. Start: `npm start`
6. Environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`, `JWT_REFRESH_SECRET`
   - `CLIENT_URL` = your Vercel frontend URL
   - `STRIPE_SECRET_KEY` (test key)
   - `AWS_*` (if using S3)

## Frontend (Vercel)

1. Import repository, set root to `frontend`
2. Framework: Vite
3. Environment variables:
   - `VITE_API_URL` = `https://your-render-app.onrender.com/api`
   - `VITE_SOCKET_URL` = `https://your-render-app.onrender.com`
4. Deploy

## Seed Database

```bash
cd backend
cp .env.example .env
# Edit MONGODB_URI
npm run seed
```

Demo accounts:
- Entrepreneur: `sarah@techwave.io` / `Password123`
- Investor: `michael@vcinnovate.com` / `Password123`

## URLs

- Frontend: https://nexus-iota-five.vercel.app (existing) or your new Vercel deployment
- Backend: configure on Render after deploy
