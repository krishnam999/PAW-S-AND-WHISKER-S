# 🚀 Quick Start Deployment

Get your Pet Adoption Platform live in 10 minutes!

## Prerequisites Checklist

- [ ] GitHub account
- [ ] Vercel account → [Sign up here](https://vercel.com/signup)
- [ ] Render account → [Sign up here](https://render.com/signup)

---

## ⚡ Quick Deployment Steps

### Step 1: Push to GitHub (2 minutes)

```bash
cd C:\xampp\htdocs\pet-adoption-platform
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/pet-adoption-platform.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your GitHub username**

---

### Step 2: Deploy Database on Render (3 minutes)

1. Go to [Render Dashboard](https://dashboard.render.com) → **New MySQL**
2. Settings:
   - Name: `pet-adoption-db`
   - Database: `pet_adoption_db`
   - Plan: **Free**
3. Click **Create Database**
4. Once created, go to **Connections** tab and copy your credentials

**Import Database:**
- Download MySQL Workbench or use online client
- Connect using External Database URL from Render
- Import `database/render-import.sql`

---

### Step 3: Deploy Backend on Render (3 minutes)

1. Render Dashboard → **New Web Service**
2. Connect your GitHub repo
3. Settings:
   - Name: `pet-adoption-backend`
   - Runtime: **PHP**
   - Root Directory: `backend`
   - Build Command: `echo "No build needed for PHP"`
   - Start Command: `php backend/start.php`
4. Environment Variables:
   ```
   DB_HOST = (from database credentials)
   DB_NAME = pet_adoption_db
   DB_USER = pet_user
   DB_PASS = (from database credentials)
   ```
5. Click **Create Web Service**
6. **Wait** for URL: `https://pet-adoption-backend.onrender.com`

---

### Step 4: Deploy Frontend on Vercel (2 minutes)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard) → **Add New Project**
2. Import GitHub repo
3. Settings:
   - Framework: **Vite**
   - Root Directory: `frontend`
   - Build: `npm run build`
   - Output: `dist`
4. Environment Variable:
   ```
   VITE_API_BASE_URL = https://pet-adoption-backend.onrender.com
   ```
5. Click **Deploy**
6. **Done!** 🎉

---

## ✅ Test Your Deployment

Visit your Vercel URL and:
- [ ] Homepage loads
- [ ] Can browse pets
- [ ] Click "Register" → Create account
- [ ] Login with your account
- [ ] Go to `/admin` → Login: `admin` / Password: `admin123`

---

## 🔗 Your Live URLs

- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`

---

## ⚠️ Common Issues

### "CORS Error"
→ Make sure `VITE_API_BASE_URL` matches your Render backend URL

### "Database Connection Failed"
→ Check environment variables in Render backend settings

### "404 on Routes"
→ Verify `vercel.json` is in `frontend/` directory

---

## 📚 Full Documentation

For detailed setup, troubleshooting, and custom configurations, see:
- [README.md](README.md) - Project overview and local setup
- [DEPLOYMENT.md](DEPLOYMENT.md) - Complete deployment guide

---

## 🆘 Need Help?

- Check deployment logs in Vercel/Render dashboards
- Review [DEPLOYMENT.md](DEPLOYMENT.md) troubleshooting section
- Create an issue on GitHub

---

**You're all set! Share your Vercel URL and let people find pets! 🐾**

