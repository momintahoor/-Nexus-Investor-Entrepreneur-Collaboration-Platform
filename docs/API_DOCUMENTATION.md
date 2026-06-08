# API Documentation

Base URL: `http://localhost:5000/api` (development)

Interactive docs: `GET /api/docs` (Swagger UI)

## Authentication

All protected routes require header: `Authorization: Bearer <accessToken>`

### POST /auth/register
```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "Password123", "role": "entrepreneur" }
```

### POST /auth/login
```json
{ "email": "sarah@techwave.io", "password": "Password123", "otp": "123456" }
```

### POST /auth/logout
Requires auth.

### POST /auth/refresh
```json
{ "refreshToken": "<token>" }
```

## Users

- `GET /users/profile` – current user
- `PUT /users/profile` – update profile fields
- `PUT /users/password` – `{ currentPassword, newPassword }`
- `GET /users/role/:role` – list investors or entrepreneurs
- `GET /users/:id` – public profile

## Meetings

- `POST /meetings` – create meeting
- `GET /meetings` – list user meetings
- `PUT /meetings/:id/accept`
- `PUT /meetings/:id/reject`
- `DELETE /meetings/:id`

## Documents

- `POST /documents/upload` – multipart form: `file`, `title`
- `GET /documents`
- `GET /documents/:id`
- `PUT /documents/:id` – update metadata or signature
- `DELETE /documents/:id`

## Payments (Stripe Sandbox)

- `POST /payments/deposit` – `{ amount }`
- `POST /payments/withdraw` – `{ amount }` (investor only)
- `POST /payments/transfer` – `{ amount, receiver }`
- `GET /payments/history`

## Collaborations

- `POST /collaborations` – `{ receiver, message }`
- `GET /collaborations`
- `PUT /collaborations/:id/respond` – `{ status: "accepted"|"declined" }`

## Messages

- `GET /messages/conversations`
- `GET /messages/:userId`
- `POST /messages` – `{ receiver, content }`
