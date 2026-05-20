# 🚀 How to Run StayMate — Fix Guide

## ✅ Correct Project Path
```
C:\Users\bhila\OneDrive\Desktop\project &&&\staymate
```

---

## ❌ Common Errors & Fixes

### Error 1: `npm error enoent Could not read package.json`
**Cause:** You ran `npm run dev` in the WRONG folder (parent folder, not project folder).
**Fix:** Always `cd` into the `staymate` folder first.

### Error 2: `& was unexpected at this time`
**Cause:** The `&&&` in the folder name breaks Windows CMD.
**Fix:** Use PowerShell (not CMD) with quoted paths.

### Error 3: Port 5173 already in use → Vite switches to 5174
**Cause:** An old `npm run dev` is still running in background.
**Fix:** Kill old node process first (see Step 1 below).

---

## 🛠️ Step-by-Step Fix (PowerShell)

### Step 1 — Kill old running servers
```powershell
Stop-Process -Name "node" -Force -ErrorAction SilentlyContinue
```

### Step 2 — Open PowerShell and navigate to project
```powershell
Set-Location "C:\Users\bhila\OneDrive\Desktop\project &&&\staymate"
```
> ⚠️ Always use QUOTES around the path because of the &&& characters

### Step 3 — Verify you are in the right folder
```powershell
Get-ChildItem
```
You should see: src/  package.json  vite.config.js  node_modules/

### Step 4 — Install dependencies (first time only)
```powershell
npm install
```

### Step 5 — Start the dev server
```powershell
npx vite --port 5173
```

### ✅ Expected Output:
```
VITE v8.0.12  ready in 350ms
➜  Local:   http://localhost:5173/
```

---

## ⚡ Easiest Option — Use the Desktop Copy (No special characters)

```powershell
Set-Location "C:\Users\bhila\Desktop\staymate"
npx vite --port 5173
```
Open browser → http://localhost:5173

---

## 📋 Quick Reference

| Problem                    | Cause                        | Fix                                      |
|----------------------------|------------------------------|------------------------------------------|
| package.json not found     | Wrong folder                 | cd into staymate/, not parent folder     |
| & was unexpected           | &&& in folder path           | Use PowerShell + quoted path             |
| Port 5173 in use           | Old server still running     | Stop-Process -Name "node" -Force         |
| Vite uses port 5174        | 5173 was already taken       | Kill old node process first              |

---

## 💡 Tip — Open Correct Folder in VS Code

Right-click the `staymate` folder → "Open with Code"

Then in VS Code terminal (opens in correct folder automatically):
```
npx vite --port 5173
```

---

## 📁 Project Structure
```
staymate/
├── src/
│   ├── pages/          ← All page components
│   ├── components/     ← Navbar, Footer, Cards
│   ├── context/        ← AppContext (state management)
│   ├── firebase/       ← Database & Auth layer
│   └── data/           ← Static PG data
├── package.json        ← Dependencies
├── vite.config.js      ← Vite configuration
└── FIREBASE_SETUP.md   ← Firebase database setup guide
```
