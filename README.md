# 🛍️ BuyMore — Modern Clothing Brand MERN App

A full-stack clothing e-commerce platform built with MongoDB, Express, React, and Node.js.

---

## ✨ Features

- **Modern Dark UI** — Premium dark theme with gold accent (`#E8C547`) and orange gradient
- **Smooth Animations** — Framer Motion page transitions + Lenis smooth scroll
- **Product Catalog** — Browse by category (Men/Women/Kids/Accessories), search, filter, sort
- **Product Detail** — Image gallery, size/color selector, quantity picker, reviews
- **Shopping Cart** — Persistent cart with localStorage, real-time total
- **Checkout Flow** — Multi-step checkout (Shipping → Review → Confirmation)
- **Authentication** — JWT-based auth with HTTP-only cookies
- **Wishlist** — Save favourite products
- **Order History** — Track all past orders with status
- **Admin Seed** — One-click product seeding via `/api/products/seed`
- **Scroll Progress Bar** — Golden scroll indicator on every page
- **Responsive** — Mobile-first design

---

## 🏗️ Tech Stack

| Layer     | Tech                                     |
|-----------|------------------------------------------|
| Frontend  | React 18, Vite, TailwindCSS, Framer Motion, Lenis |
| Backend   | Node.js, Express.js                       |
| Database  | MongoDB + Mongoose                        |
| Auth      | JWT + bcryptjs + HTTP-only cookies        |
| State     | React Context (Auth, Cart) + TanStack Query |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Clone & Install

```bash
# Install root concurrently
npm install

# Install all dependencies
npm run install:all
```

### 2. Configure Environment

```bash
# Server
cp server/.env.example server/.env
# Edit server/.env — set your MONGODB_URI and JWT_SECRET

# Client (optional — proxied via Vite by default)
cp client/.env.example client/.env
```

### 3. Seed the Database

After starting the server, call this once:

```
POST http://localhost:5000/api/products/seed
```

Or via browser: open `http://localhost:5000/api/products/seed` (use a REST client like Thunder Client / Postman)

### 4. Run Dev Server

```bash
npm run dev
```

- Frontend: http://localhost:5173  
- Backend API: http://localhost:5000/api

---

## 📁 Project Structure

```
buymore/
├── server/
│   └── src/
│       ├── config/       # DB connection
│       ├── models/       # User, Product, Order, Review
│       ├── controllers/  # Business logic
│       ├── routes/       # API routes
│       └── middleware/   # Auth, Error handler
└── client/
    └── src/
        ├── animations/   # Framer Motion variants
        ├── components/   # UI + Layout components
        ├── context/      # Auth + Cart context
        ├── lib/          # Axios instance
        └── pages/        # All page components
```

---

## 🔑 API Reference

| Method | Endpoint                     | Auth     | Description          |
|--------|------------------------------|----------|----------------------|
| POST   | /api/auth/register           | —        | Register user        |
| POST   | /api/auth/login              | —        | Login                |
| POST   | /api/auth/logout             | —        | Logout               |
| GET    | /api/auth/me                 | User     | Current user         |
| GET    | /api/products                | —        | Get products (filter)|
| GET    | /api/products/featured       | —        | Featured products    |
| POST   | /api/products/seed           | —        | Seed 12 products     |
| GET    | /api/products/:id            | —        | Single product       |
| POST   | /api/orders                  | User     | Place order          |
| GET    | /api/orders/mine             | User     | My orders            |
| GET    | /api/users/profile           | User     | Get profile          |
| PUT    | /api/users/profile           | User     | Update profile       |
| PUT    | /api/users/wishlist/:id      | User     | Toggle wishlist      |

---

## 🎨 Design System

| Token         | Value       |
|---------------|-------------|
| Background    | `#0A0A0A`   |
| Surface       | `#111111`   |
| Border        | `#2A2A2A`   |
| Accent Gold   | `#E8C547`   |
| Accent Orange | `#FF6B35`   |
| Text          | `#F5F5F5`   |
| Muted Text    | `#888888`   |
| Font Display  | Syne        |
| Font Body     | Inter        |

---

## 🌱 Seed Data

Running the seed endpoint creates 12 products across all categories with real Unsplash images, including:
- Oversized Noir Tee
- Slim Fit Cargo Pants
- Floral Wrap Dress
- High-Waist Joggers
- Graphic Print Hoodie
- Linen Shirt Dress
- Kids Dino Tee Set
- Leather Crossbody Bag
- Denim Jacket Classic
- Crop Blazer
- Ribbed Knit Sweater
- Sneaker Socks Pack

---

## 📜 License

MIT — Built for BuyMore Clothing Brand
