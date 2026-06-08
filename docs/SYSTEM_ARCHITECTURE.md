# System Architecture

```mermaid
flowchart TB
  subgraph client [Frontend - React/Vite]
    UI[Pages & Components]
    AuthCtx[Auth Context]
    API[Axios Client]
    Socket[Socket.IO Client]
    WebRTC[WebRTC Peer]
  end

  subgraph server [Backend - Express]
    Routes[REST Routes]
    AuthMW[JWT Middleware]
    Controllers[Controllers]
    Services[Services]
    VideoSocket[Video Socket]
  end

  subgraph data [Data Layer]
    MongoDB[(MongoDB Atlas)]
    S3[(AWS S3)]
    Stripe[Stripe Sandbox]
  end

  UI --> AuthCtx --> API --> Routes
  UI --> Socket --> VideoSocket
  Socket --> WebRTC
  Routes --> AuthMW --> Controllers --> Services
  Services --> MongoDB
  Services --> S3
  Services --> Stripe
  VideoSocket --> WebRTC
```

## Modules

| Module | Technology |
|--------|------------|
| Frontend | React 19, Vite, Tailwind, React Router, Axios |
| Backend | Node.js, Express, Mongoose |
| Auth | JWT + refresh tokens, bcrypt, optional OTP 2FA |
| Realtime | Socket.IO signaling + WebRTC media |
| Storage | Multer + AWS S3 |
| Payments | Stripe test environment |
| Security | Helmet, CORS, rate limit, mongo sanitize, XSS clean |

## User Roles

- **Entrepreneur**: startup profiles, find investors, request meetings
- **Investor**: browse startups, manage deals, withdraw funds
