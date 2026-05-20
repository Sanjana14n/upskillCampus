# 🛒 My Store — Ecommerce Project

A full-stack ecommerce app built with Node.js, Express, MongoDB, and vanilla JS.

## What was fixed

| Issue | Fix |
|---|---|
| Passwords stored in plaintext | `bcryptjs` hashing (salt rounds: 10) |
| No authentication on backend routes | JWT tokens — orders require `Authorization: Bearer <token>` |
| Hardcoded `localhost:3000` URLs in frontend | All API calls now use relative URLs (`/products`, `/orders`, etc.) |
| Duplicate files at root + `public/` | Removed root duplicates — everything served from `public/` |
| No user isolation for orders | Orders tied to `userId`; users only see their own orders |
| Frontend auth by string comparison | Token stored in `localStorage`, sent as Bearer header |
| Login bug (signup function checked for "Login successful") | Completely rewritten auth flow |

## Setup

### Requirements
- Node.js 18+
- MongoDB running locally on port `27017`

### Install
```bash
npm install
```

### Start
```bash
node server.js
```

Open http://localhost:3000/login.html

### Seed products
After signing up and logging in, call the seed endpoint once with your token:
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/add-products
```

Or just sign up → log in → products will load from DB (seed first time only).

## Project structure

```
ecommerce-project/
├── server.js          # Express backend (auth, products, orders)
├── package.json
└── public/            # Static files served by Express
    ├── index.html     # Main dashboard
    ├── login.html     # Login / signup
    ├── script.js      # Frontend logic
    ├── style.css      # Styles
    ├── *.jpg / *.webp # Product images
```

## Environment variables

Set `JWT_SECRET` in production:
```bash
JWT_SECRET=your-long-random-secret node server.js
```

## API Routes

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/signup` | — | Register with email + password |
| POST | `/login` | — | Login, returns JWT token |
| GET | `/products` | — | List all products |
| POST | `/orders` | ✅ JWT | Place order |
| GET | `/orders` | ✅ JWT | Get your orders |
| GET | `/add-products` | ✅ JWT | Seed the product catalogue |
