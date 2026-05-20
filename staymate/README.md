# 🏠 StayMate — PG & Hostel Booking Platform

A modern, full-stack PG and Hostel booking marketplace built for students and working professionals.

![StayMate](https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&q=80)

## 🌟 Features

### For Students
- 🔍 Search PGs by city, price, gender, facilities
- 📋 View detailed PG listings with images and amenities
- 📅 Book rooms instantly with payment details
- 📦 Track all bookings in My Bookings page
- ❌ Cancel bookings anytime

### For PG Owners
- 🏠 Add new PG / Hostel / Flat listings
- ✏️ Edit and manage existing listings
- 📊 Owner Dashboard with stats and booking requests
- ✅ Accept or Decline booking requests
- 🗑️ Delete listings

### General
- 🔐 Firebase Authentication (Email + Google)
- 👤 Two roles: Student & Owner
- 🌙 Smooth animations with Framer Motion
- 📱 Fully responsive mobile-first design
- 🔔 Toast notifications
- ⚡ Real-time updates via Firestore

---

## 🛠️ Tech Stack

### Frontend
| Tech | Purpose |
|------|---------|
| React.js | UI Framework |
| Vite | Build Tool |
| Tailwind CSS v4 | Styling |
| React Router v7 | Navigation |
| Framer Motion | Animations |
| Firebase Auth | Authentication |
| Firestore | Real-time Database |
| React Hook Form | Form Handling |
| React Hot Toast | Notifications |
| React Icons | Icons |

### Backend
| Tech | Purpose |
|------|---------|
| Node.js | Runtime |
| Express.js | REST API |
| MongoDB Atlas | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| Cloudinary | Image Upload |
| Multer | File Handling |

---

## 📁 Project Structure

```
Staymate-PG-Booking-Platform/
├── staymate/                    ← React Frontend
│   ├── src/
│   │   ├── api/                 ← Axios API services
│   │   ├── components/          ← Reusable components
│   │   ├── context/             ← App state (Context API)
│   │   ├── firebase/            ← Firebase config & DB
│   │   ├── pages/               ← All pages
│   │   │   ├── owner/           ← Owner dashboard pages
│   │   │   └── ...              ← Student pages
│   │   └── data/                ← Static seed data
│   ├── vercel.json              ← Vercel deployment config
│   └── package.json
│
└── staymate-backend/            ← Express Backend
    ├── config/                  ← DB & Cloudinary config
    ├── controllers/             ← Route handlers
    ├── middleware/              ← Auth & error middleware
    ├── models/                  ← Mongoose schemas
    ├── routes/                  ← API routes
    ├── utils/                   ← Helper functions
    ├── vercel.json              ← Vercel deployment config
    └── server.js
```

---

## 🚀 Getting Started

### Frontend Setup
```bash
cd staymate
npm install
npm run dev
```
Open → http://localhost:5173

### Backend Setup
```bash
cd staymate-backend
npm install
npm run dev
```
API runs on → http://localhost:5000

### Environment Variables

**Frontend** (`staymate/.env`):
```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_URL=http://localhost:5000/api
```

**Backend** (`staymate-backend/.env`):
```env
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/staymate
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register user |
| POST | /api/auth/login | Public | Login user |
| GET | /api/pg | Public | All PG listings |
| GET | /api/pg/:id | Public | Single PG |
| POST | /api/pg/add | Owner | Add PG |
| PUT | /api/pg/update/:id | Owner | Update PG |
| DELETE | /api/pg/delete/:id | Owner | Delete PG |
| POST | /api/bookings/create | Student | Create booking |
| GET | /api/bookings/my | Student | My bookings |
| GET | /api/bookings/owner | Owner | Owner bookings |

---

## 🌐 Deployment

- **Frontend** → Vercel (Root: `staymate/`, Build: `npm run build`, Output: `dist`)
- **Backend** → Vercel (Root: `staymate-backend/`)
- **Database** → MongoDB Atlas
- **Auth** → Firebase

See `staymate/DEPLOY_TO_VERCEL.md` for full deployment guide.

---

## 👨‍💻 Author

Built with ❤️ using React, Firebase, Node.js and MongoDB
