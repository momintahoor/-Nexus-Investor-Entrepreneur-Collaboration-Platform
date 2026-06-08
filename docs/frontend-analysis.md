# Frontend Analysis – Nexus Platform

## Source Status

The GitHub repository was empty at project start. The live frontend at [https://nexus-iota-five.vercel.app](https://nexus-iota-five.vercel.app) was analyzed via deployment bundle inspection and UI exploration. The React source in `/frontend` recreates and extends that application with full backend integration.

## Existing Functionality (Deployed UI)

### Authentication
- Login (`/login`) with Entrepreneur/Investor role selection
- Registration (`/register`)
- Demo accounts (seeded in backend)
- Remember me, forgot password link

### Dashboards
- **Entrepreneur** (`/dashboard/entrepreneur`): stats, collaboration requests, recommended investors
- **Investor** (`/dashboard/investor`): pipeline stats, featured startups, transactions

### Discovery
- Find Investors (`/investors`)
- Find Startups (`/entrepreneurs`)
- Profile views (`/profile/entrepreneur/:id`, `/profile/investor/:id`)

### Communication
- Messages (`/messages`, `/chat/:userId`)
- Notifications (`/notifications`)

### Business Tools
- Meetings scheduling (`/meetings`)
- Video calls (`/video`)
- Document chamber (`/documents`)
- Payments (`/payments`)
- Deals pipeline (`/deals`)

### Account
- Profile (`/profile`)
- Settings (`/settings`) – password, 2FA
- Help (`/help`)

## Missing Backend Functionality (Now Implemented)

| Feature | Previous State | Backend API |
|---------|---------------|-------------|
| Authentication | Local/mock only | `POST /api/auth/*` |
| User profiles | Static mock data | `GET/PUT /api/users/profile` |
| Collaboration requests | UI only | `POST/GET /api/collaborations` |
| Meetings | Display only | `POST/GET/PUT/DELETE /api/meetings` |
| Video calls | UI placeholder | Socket.IO + WebRTC signaling |
| Documents | Static list | `POST/GET/PUT/DELETE /api/documents` |
| Payments | Mock amounts | `POST /api/payments/*` (Stripe sandbox) |
| Messages | Mock threads | `GET/POST /api/messages` |

## API Requirements

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/refresh`
- `POST /api/auth/2fa/enable`

### Users
- `GET /api/users/profile`
- `PUT /api/users/profile`
- `PUT /api/users/password`
- `GET /api/users/role/:role`
- `GET /api/users/:id`

### Meetings
- `POST /api/meetings`
- `GET /api/meetings`
- `PUT /api/meetings/:id/accept`
- `PUT /api/meetings/:id/reject`
- `DELETE /api/meetings/:id`

### Documents
- `POST /api/documents/upload`
- `GET /api/documents`
- `GET /api/documents/:id`
- `PUT /api/documents/:id`
- `DELETE /api/documents/:id`

### Payments
- `POST /api/payments/deposit`
- `POST /api/payments/withdraw`
- `POST /api/payments/transfer`
- `GET /api/payments/history`

### Realtime
- Socket.IO events: `create-room`, `join-room`, `offer`, `answer`, `ice-candidate`, `toggle-camera`, `toggle-microphone`, `end-call`
