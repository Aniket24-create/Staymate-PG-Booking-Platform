# 🚀 StayMate Backend — Setup Guide

## Folder Structure
```
staymate-backend/
├── config/
│   ├── db.js              ← MongoDB Atlas connection
│   └── cloudinary.js      ← Cloudinary + Multer config
├── controllers/
│   ├── authController.js  ← Register, Login, GetMe
│   ├── pgController.js    ← CRUD for PG listings
│   └── bookingController.js ← Booking management
├── middleware/
│   ├── auth.js            ← JWT protect + authorize
│   └── errorHandler.js    ← Global error handler
├── models/
│   ├── User.js            ← User schema (student/owner)
│   ├── PG.js              ← PG listing schema
│   └── Booking.js         ← Booking schema
├── routes/
│   ├── authRoutes.js
│   ├── pgRoutes.js
│   └── bookingRoutes.js
├── utils/
│   └── generateToken.js   ← JWT token generator
├── server.js              ← Entry point
├── .env                   ← Your secrets (never commit this)
└── package.json
```

---

## Step 1 — Install Dependencies

Open terminal in the `staymate-backend` folder:
```bash
npm install
```

---

## Step 2 — Setup MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Create a free account → Create a cluster (M0 Free Tier)
3. Click **Connect** → **Connect your application**
4. Copy the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/staymate
   ```
5. Replace `<username>` and `<password>` with your credentials
6. Paste it in `.env` as `MONGO_URI`

---

## Step 3 — Setup Cloudinary (Image Upload)

1. Go to https://cloudinary.com → Sign up free
2. Go to **Dashboard** → copy:
   - Cloud Name
   - API Key
   - API Secret
3. Paste them in `.env`

---

## Step 4 — Configure .env

Copy `.env.example` to `.env` and fill in your values:
```env
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/staymate
JWT_SECRET=your_long_random_secret_here
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

---

## Step 5 — Run the Backend

**Development (with auto-restart):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

**Expected output:**
```
✅ MongoDB Connected: cluster0.mongodb.net
🚀 StayMate API running on http://localhost:5000
📦 Environment: development
```

---

## API Reference

### Auth APIs
| Method | Endpoint              | Access  | Description        |
|--------|-----------------------|---------|--------------------|
| POST   | /api/auth/register    | Public  | Register new user  |
| POST   | /api/auth/login       | Public  | Login user         |
| GET    | /api/auth/me          | Private | Get current user   |
| PUT    | /api/auth/update-profile | Private | Update profile  |

### PG APIs
| Method | Endpoint              | Access       | Description         |
|--------|-----------------------|--------------|---------------------|
| GET    | /api/pg               | Public       | All PGs with filters|
| GET    | /api/pg/:id           | Public       | Single PG           |
| GET    | /api/pg/owner/my      | Owner only   | Owner's listings    |
| POST   | /api/pg/add           | Owner only   | Add new PG          |
| PUT    | /api/pg/update/:id    | Owner only   | Update PG           |
| DELETE | /api/pg/delete/:id    | Owner only   | Delete PG           |

### Booking APIs
| Method | Endpoint                  | Access       | Description          |
|--------|---------------------------|--------------|----------------------|
| POST   | /api/bookings/create      | Student only | Create booking       |
| GET    | /api/bookings/my          | Student only | My bookings          |
| GET    | /api/bookings/owner       | Owner only   | Bookings for my PGs  |
| GET    | /api/bookings/:id         | Private      | Single booking       |
| PUT    | /api/bookings/cancel/:id  | Student only | Cancel booking       |
| PUT    | /api/bookings/status/:id  | Owner only   | Update status        |

---

## Query Parameters for GET /api/pg

```
GET /api/pg?city=Bangalore&gender=Female&minRent=5000&maxRent=15000&wifi=true&sort=price-low&page=1&limit=10
```

| Param    | Example         | Description              |
|----------|-----------------|--------------------------|
| city     | Bangalore       | Filter by city           |
| gender   | Female          | Male / Female / Any      |
| minRent  | 5000            | Minimum rent             |
| maxRent  | 15000           | Maximum rent             |
| wifi     | true            | Has WiFi                 |
| ac       | true            | Has AC                   |
| food     | true            | Food included            |
| roomType | Single          | Single/Double/Triple     |
| search   | koramangala     | Text search              |
| sort     | price-low       | price-low/price-high/rating/popular |
| page     | 1               | Pagination               |
| limit    | 10              | Results per page         |

---

## Frontend Integration (React + Axios)

The frontend API files are in `staymate/src/api/`:
- `axiosInstance.js` — base Axios config with JWT interceptor
- `authAPI.js`       — register, login, logout
- `pgAPI.js`         — fetch, add, update, delete PGs
- `bookingAPI.js`    — create, view, cancel bookings

Add this to your frontend `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

Example usage in React:
```js
import { fetchAllPGs } from "../api/pgAPI";

const pgs = await fetchAllPGs({ city: "Bangalore", sort: "rating" });
```

---

## Test with curl

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"123456","role":"student"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"123456"}'
```

**Get all PGs:**
```bash
curl http://localhost:5000/api/pg
```
