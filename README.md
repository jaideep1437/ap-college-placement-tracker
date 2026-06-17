# 🎓 AP College Placement Tracker
### Complete Setup, Development & Deployment Guide

---

## 📁 Project Structure

```
college-placement-app/
├── backend/
│   ├── server.js              ← Express server entry point
│   ├── package.json
│   ├── .env.example           ← Copy to .env and fill values
│   ├── models/
│   │   └── College.js         ← MongoDB schema
│   ├── routes/
│   │   ├── colleges.js        ← GET/POST/PUT college data
│   │   ├── search.js          ← Search endpoint
│   │   └── stats.js           ← Summary & compare endpoints
│   └── data/
│       ├── colleges.js        ← Static AP college data (fallback)
│       └── seed.js            ← DB seeder script
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js             ← Routes setup
│   │   ├── index.js           ← React entry
│   │   ├── services/
│   │   │   └── api.js         ← All API calls (axios)
│   │   ├── components/
│   │   │   ├── Navbar.js/css
│   │   │   ├── CollegeCard.js/css
│   │   │   └── PlacementChart.js
│   │   ├── pages/
│   │   │   ├── Home.js/css           ← Landing page + hero search
│   │   │   ├── CollegeList.js/css    ← Browse + filter all colleges
│   │   │   ├── CollegeDetail.js/css  ← Full college detail + charts
│   │   │   └── Compare.js/css        ← Side-by-side comparison
│   │   └── styles/
│   │       └── global.css
│   └── package.json
│
├── render.yaml                ← Backend deploy config (Render.com)
├── vercel.json                ← Frontend deploy config (Vercel)
├── .gitignore
└── package.json               ← Root scripts
```

---

## ⚙️ Prerequisites

Install these before starting:

| Tool | Download |
|------|---------|
| Node.js (v18+) | https://nodejs.org |
| npm (comes with Node) | included |
| MongoDB (optional, local) | https://www.mongodb.com/try/download/community |
| Git | https://git-scm.com |
| VS Code (recommended) | https://code.visualstudio.com |

---

## 🚀 Step 1 — Local Development Setup

### 1.1 Install all dependencies
```bash
# From the project root folder
cd college-placement-app

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 1.2 Configure backend environment
```bash
# Inside /backend folder
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/collegePlacements
FRONTEND_URL=http://localhost:3000
```

> ✅ Even without MongoDB, the app works using built-in static data.

### 1.3 (Optional) Seed MongoDB with college data
```bash
# Inside /backend folder
node data/seed.js
```

### 1.4 Run the backend
```bash
# Inside /backend folder
npm run dev
# Server starts at http://localhost:5000
```

### 1.5 Run the frontend
```bash
# Inside /frontend folder (new terminal)
npm start
# App opens at http://localhost:3000
```

---

## 🌐 API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/colleges | List all colleges |
| GET | /api/colleges?type=Deemed | Filter by type |
| GET | /api/colleges/:slug | Get single college detail |
| POST | /api/colleges | Add new college |
| PUT | /api/colleges/:slug | Update college |
| GET | /api/search?q=jntu | Search colleges |
| GET | /api/stats/summary | Platform-wide stats |
| GET | /api/stats/compare?slugs=a,b | Compare colleges |
| GET | /api/health | Health check |

### Example API responses:
```bash
# Test in browser or Postman
http://localhost:5000/api/colleges
http://localhost:5000/api/colleges/kl-university
http://localhost:5000/api/search?q=gitam
http://localhost:5000/api/stats/summary
http://localhost:5000/api/stats/compare?slugs=jntu-kakinada,kl-university
```

---

## ☁️ Step 2 — Deploy to the Internet (Free)

### PART A: Deploy Backend to Render.com

1. Go to https://render.com and create a free account
2. Click **"New" → "Web Service"**
3. Connect your GitHub repo (push your code to GitHub first)
4. Set these values:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas URI (see below)
   - `FRONTEND_URL` = your Vercel URL (add after step B)
6. Click **Deploy**
7. Copy your Render URL: `https://college-placement-api.onrender.com`

### PART B: Set Up Free MongoDB Atlas (Cloud Database)

1. Go to https://cloud.mongodb.com → Create free account
2. Create a **free M0 cluster**
3. Click **"Connect" → "Drivers"** → copy the connection string
4. Replace `<password>` in the string with your DB user password
5. Paste this as `MONGO_URI` in Render environment variables
6. Run the seeder: update `.env` with Atlas URI and run `node data/seed.js`

### PART C: Deploy Frontend to Vercel

1. Go to https://vercel.com → Create free account
2. Click **"New Project"** → Import your GitHub repo
3. Set:
   - **Root Directory:** `frontend`
   - **Framework:** Create React App
4. Add Environment Variable:
   - `REACT_APP_API_URL` = `https://your-render-backend.onrender.com/api`
5. Click **Deploy**
6. Your app is live at `https://your-app.vercel.app` 🎉

---

## 📦 Step 3 — Push to GitHub

```bash
# From project root
git init
git add .
git commit -m "Initial commit: AP College Placement Tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ap-placement-tracker.git
git push -u origin main
```

---

## ➕ How to Add More Colleges

### Option 1 — Edit static data file
Open `backend/data/colleges.js` and add a new college object following the same format. Then re-run `node data/seed.js`.

### Option 2 — Use the API (POST)
```bash
curl -X POST http://localhost:5000/api/colleges \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "vignan-university",
    "college": "Vignan University",
    "location": "Guntur, Andhra Pradesh",
    "state": "Andhra Pradesh",
    "type": "Deemed",
    "overall_placement_rate": 75,
    "avg_package_lpa": 5.5,
    "highest_package_lpa": 0.50,
    "years": [...],
    "top_recruiters": ["TCS", "Wipro"]
  }'
```

---

## 🔮 Future Features to Add

| Feature | How |
|---------|-----|
| Admin dashboard | Add JWT auth + admin routes to edit/add colleges |
| College ratings by students | Add a Review model in MongoDB |
| Branch-wise placement data | Extend the Year schema to include branch breakdown |
| Email alerts for new data | Use Nodemailer + cron jobs |
| College logo images | Store in Cloudinary, add logo_url field |
| Telangana colleges | Duplicate data file for TS colleges |
| Mobile app | Use React Native with the same backend API |

---

## 🛠️ Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router, Recharts, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Deployment (Frontend) | Vercel (free) |
| Deployment (Backend) | Render.com (free) |
| Database Hosting | MongoDB Atlas (free 512MB) |

---

## 🐛 Common Issues & Fixes

**"CORS error" in browser:**
→ Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL exactly.

**"Cannot connect to MongoDB":**
→ App will still work using static data. Check your Atlas IP whitelist (allow 0.0.0.0/0).

**"Module not found" errors:**
→ Run `npm install` again inside both `backend/` and `frontend/` folders.

**Render backend sleeps after 15 min (free tier):**
→ Use https://uptimerobot.com to ping your backend URL every 10 minutes (free).

---

*Built for students of Andhra Pradesh 🌟*
