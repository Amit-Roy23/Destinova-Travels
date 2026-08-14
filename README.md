# 🌍 Destinova Travels - Tour & Travel Company Website

A modern, full-stack tour and travel platform built with **React (Vite + TypeScript + Tailwind CSS)** on the frontend and **Node.js (Express + TypeScript + Mongoose + Zod)** on the backend.

---

## 🚀 Features

- 🏖️ **Tour Packages:** Browse domestic and international packages filtered by category, price, duration, and search keywords.
- 📍 **Detailed Package Page:** Itinerary days breakdown, inclusions/exclusions, gallery, price, and customer reviews.
- 📝 **Booking & Enquiries:** Request trip bookings and submit custom trip enquiries.
- 📰 **Travel Blog:** Travel guides and articles with detailed views.
- 🔒 **Admin Portal:** Secure JWT-based dashboard to manage packages, bookings, blog posts, and enquiries.
- ⚡ **Full Monorepo Setup:** Single root command to spin up client and server concurrently.

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Framework:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS + Lucide Icons
- **Routing:** React Router v6
- **State & Fetching:** TanStack React Query v5 + Axios
- **Validation:** Zod

### Backend (`/server`)
- **Runtime & Server:** Node.js + Express + TypeScript
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (Bearer Token / Cookie) + bcryptjs
- **Validation:** Zod middleware
- **File Uploads:** Multer (local `/uploads` folder)

---

## 📁 Directory Structure

```
Destinova Travels/
├── client/                     # React Vite Frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/         # Common, Home, Packages, Booking, Blog, Admin components
│   │   ├── context/            # AuthContext for Admin
│   │   ├── hooks/              # Custom React Query hooks
│   │   ├── layouts/            # MainLayout & AdminLayout
│   │   ├── lib/                # Axios instance & Query client
│   │   ├── pages/              # Public & Admin pages
│   │   ├── routes/             # AppRoutes & ProtectedRoute
│   │   ├── types/              # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── tailwind.config.ts
│   └── vite.config.ts
├── server/                     # Express TypeScript Backend
│   ├── src/
│   │   ├── config/             # Database & environment configs
│   │   ├── controllers/        # Package, Booking, Blog, Auth, Enquiry, Upload controllers
│   │   ├── middlewares/        # Auth, Error handling, Upload, Zod validation
│   │   ├── models/             # Mongoose schemas (Package, Booking, Blog, Admin, Enquiry, Review)
│   │   ├── routes/             # REST endpoints under /api/v1
│   │   ├── utils/              # API response wrapper, asyncHandler, JWT generator
│   │   ├── validators/         # Zod schemas
│   │   ├── seed.ts             # Initial data seeding
│   │   └── server.ts           # App entrypoint
│   └── uploads/                # Local image uploads
├── .gitignore
├── README.md
└── package.json                # Root scripts & concurrently launcher
```

---

## ⚡ Quick Start

### 1. Install Dependencies

In the root directory, run:
```bash
npm run install:all
```
*This will install dependencies for root, `/client`, and `/server`.*

### 2. Configure Environment Variables

Create `.env` files in both `/client` and `/server`:

**`/server/.env`**:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/destinova_travels
JWT_SECRET=super_secret_destinova_jwt_key_2026
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**`/client/.env`**:
```env
VITE_API_URL=http://localhost:5000/api/v1
```

### 3. Seed Initial Data (Optional)

To seed initial packages, blogs, and the default admin user:
```bash
npm run seed
```
*Default Admin Login Credentials:*
- **Email:** `admin@destinova.com`
- **Password:** `admin123`

### 4. Run Development Server

From the root directory:
```bash
npm run dev
```

- **Frontend App:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000/api/v1](http://localhost:5000/api/v1)
- **Admin Dashboard:** [http://localhost:5173/admin/login](http://localhost:5173/admin/login)

---

## 📡 API Endpoints Summary (`/api/v1`)

| Resource | Method | Endpoint | Access |
| :--- | :--- | :--- | :--- |
| **Auth** | POST | `/api/v1/auth/login` | Public |
| | GET | `/api/v1/auth/me` | Admin |
| | POST | `/api/v1/auth/seed-admin` | Public (Convenience) |
| **Packages** | GET | `/api/v1/packages` | Public |
| | GET | `/api/v1/packages/:id` | Public |
| | GET | `/api/v1/packages/slug/:slug` | Public |
| | POST | `/api/v1/packages` | Admin |
| | PUT | `/api/v1/packages/:id` | Admin |
| | DELETE | `/api/v1/packages/:id` | Admin |
| **Bookings** | POST | `/api/v1/bookings` | Public |
| | GET | `/api/v1/bookings` | Admin |
| | PATCH | `/api/v1/bookings/:id/status` | Admin |
| **Enquiries**| POST | `/api/v1/enquiries` | Public |
| | GET | `/api/v1/enquiries` | Admin |
| **Blog** | GET | `/api/v1/blog` | Public |
| | GET | `/api/v1/blog/:slug` | Public |
| | POST | `/api/v1/blog` | Admin |
| | PUT | `/api/v1/blog/:id` | Admin |
| | DELETE | `/api/v1/blog/:id` | Admin |
| **Upload** | POST | `/api/v1/upload` | Admin |

---

## 📄 License
ISC © 2026 Destinova Travels.
