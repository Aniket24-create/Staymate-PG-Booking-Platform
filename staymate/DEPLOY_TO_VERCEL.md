# 🚀 Deploy StayMate to Vercel — Complete Guide

## What We're Deploying
- **Frontend** (React + Vite) → Vercel
- **Backend** (Node + Express) → Vercel (separate project)
- **Database** → MongoDB Atlas (cloud)
- **Auth + Firestore** → Firebase (cloud)

---

## PART 1 — Deploy Backend First

### Step 1 — Push Backend to GitHub

1. Go to https://github.com → Click **New Repository**
2. Name it: `staymate-backend`
3. Set to **Public** or Private → Click **Create**

Open PowerShell in `C:\Users\bhila\Desktop\staymate-backend`:
```powershell
git init
git add .
git commit -m "Initial backend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/staymate-backend.git
git push -u origin main
```

### Step 2 — Deploy Backend on Vercel

1. Go to https://vercel.com → Sign in with GitHub
2. Click **"Add New Project"**
3. Import `staymate-backend` repository
4. Framework Preset: **Other**
5. Root Directory: leave empty (`.`)
6. Click **"Environment Variables"** and add:

| Key | Value |
|-----|-------|
| `MONGO_URI` | `mongodb+srv://user:pass@cluster.mongodb.net/staymate` |
| `JWT_SECRET` | `your_long_random_secret_here` |
| `JWT_EXPIRE` | `7d` |
| `CLOUDINARY_CLOUD_NAME` | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | `your_api_key` |
| `CLOUDINARY_API_SECRET` | `your_api_secret` |
| `CLIENT_URL` | `https://staymate-frontend.vercel.app` |
| `NODE_ENV` | `production` |

7. Click **Deploy**
8. Copy your backend URL: `https://staymate-backend-xxx.vercel.app`

---

## PART 2 — Deploy Frontend

### Step 3 — Push Frontend to GitHub

1. Go to https://github.com → Click **New Repository**
2. Name it: `staymate-frontend`

Open PowerShell in `C:\Users\bhila\Desktop\staymate`:
```powershell
git init
git add .
git commit -m "Initial frontend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/staymate-frontend.git
git push -u origin main
```

### Step 4 — Deploy Frontend on Vercel

1. Go to https://vercel.com → Click **"Add New Project"**
2. Import `staymate-frontend` repository
3. Framework Preset: **Vite**
4. Root Directory: leave empty
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **"Environment Variables"** and add:

| Key | Value |
|-----|-------|
| `VITE_FIREBASE_API_KEY` | Your Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | `yourproject.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | `yourproject` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `yourproject.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Your sender ID |
| `VITE_FIREBASE_APP_ID` | Your app ID |
| `VITE_API_URL` | `https://staymate-backend-xxx.vercel.app/api` |

8. Click **Deploy**
9. Your site is live at: `https://staymate-frontend-xxx.vercel.app`

---

## PART 3 — Final Configuration

### Step 5 — Update CORS in Backend

After getting your frontend URL, go to Vercel Backend project:
- **Settings → Environment Variables**
- Update `CLIENT_URL` to your actual frontend URL
- Click **Redeploy**

### Step 6 — Update Firebase Authorized Domains

1. Go to https://console.firebase.google.com
2. Your Project → **Authentication → Settings → Authorized domains**
3. Click **Add domain**
4. Add: `staymate-frontend-xxx.vercel.app`

### Step 7 — Update Firestore Rules

In Firebase Console → **Firestore → Rules**:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /pgs/{pgId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /bookings/{bookingId} {
      allow read, write: if request.auth != null;
    }
    match /reviews/{reviewId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## Quick Checklist

- [ ] MongoDB Atlas cluster created and MONGO_URI copied
- [ ] Firebase project created and config keys copied
- [ ] Backend pushed to GitHub
- [ ] Backend deployed on Vercel with all env vars
- [ ] Frontend pushed to GitHub
- [ ] Frontend deployed on Vercel with all env vars
- [ ] VITE_API_URL points to deployed backend
- [ ] CLIENT_URL in backend points to deployed frontend
- [ ] Firebase authorized domains updated
- [ ] Firestore security rules updated

---

## Troubleshooting

**Build fails on Vercel:**
- Check that all env variables are set
- Check build logs in Vercel dashboard

**CORS error in browser:**
- Make sure CLIENT_URL in backend env matches your exact frontend URL
- Redeploy backend after updating

**Firebase auth not working:**
- Add your Vercel domain to Firebase Authorized Domains

**API calls failing:**
- Check VITE_API_URL is set correctly (no trailing slash)
- Test backend health: `https://your-backend.vercel.app/`
