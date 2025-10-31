# 🚀 Deployment Guide

Complete step-by-step guide to deploy the Pet Adoption Platform to GitHub, Vercel, and Render.

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ GitHub account
- ✅ Vercel account ([Sign up](https://vercel.com/signup))
- ✅ Render account ([Sign up](https://render.com/signup))
- ✅ Git installed on your local machine
- ✅ Node.js and npm installed

---

## Step 1: Prepare Your Code for GitHub

### 1.1 Initialize Git Repository

```bash
# Navigate to your project directory
cd C:\xampp\htdocs\pet-adoption-platform

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Pet Adoption Platform ready for deployment"
```

### 1.2 Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+" icon** in the top right → **New repository**
3. Fill in:
   - **Repository name**: `pet-adoption-platform`
   - **Description**: Pet Adoption Platform - React Frontend & PHP Backend
   - **Visibility**: Public (or Private if you prefer)
   - ❌ **DON'T** initialize with README, .gitignore, or license (we already have these)
4. Click **Create repository**

### 1.3 Push to GitHub

```bash
# Add your GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/pet-adoption-platform.git

# Rename branch to main (if using master)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Step 2: Deploy Database on Render

### 2.1 Create MySQL Database

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **New** → **MySQL**
3. Configure your database:
   ```
   Name: pet-adoption-db
   Database: pet_adoption_db
   User: pet_user
   Plan: Free
   Region: Choose closest to you
   ```
4. Click **Create Database**
5. Wait for the database to be provisioned (~2 minutes)

### 2.2 Get Database Credentials

Once created, go to your database service and note:
- **Internal Database URL** (for Render services to connect)
- **External Database URL** (for external connections)
- Copy these for later use

### 2.3 Import Database Schema

You have several options:

#### Option A: Using Render Shell (Easiest)
1. Go to your database service on Render
2. Click **Shell** tab
3. Run:
   ```bash
   mysql -u pet_user -p pet_adoption_db < /path/to/schema.sql
   ```

#### Option B: Using MySQL Client
1. Download the **External Database URL** from Render
2. Use MySQL Workbench, phpMyAdmin, or command line to connect
3. Import `database/schema.sql`

#### Option C: Using PHP Script
Create a temporary import script (we'll create this if needed)

---

## Step 3: Deploy Backend API on Render

### 3.1 Connect Repository

1. In Render Dashboard, click **New** → **Web Service**
2. Click **Connect GitHub account** (if not already connected)
3. Authorize Render to access your repositories
4. Select `pet-adoption-platform` repository
5. Click **Connect**

### 3.2 Configure Backend Service

Fill in the configuration:

```
Name: pet-adoption-backend
Environment: PHP
Region: Same as database
Branch: main
Root Directory: backend
Runtime: PHP
```

### 3.3 Set Build and Start Commands

```
Build Command: echo "No build needed for PHP"
Start Command: php backend/start.php
```

### 3.4 Add Environment Variables

Click **Add Environment Variable** and add:

```
DB_HOST          = (from your database credentials)
DB_NAME          = pet_adoption_db
DB_USER          = pet_user
DB_PASS          = (from your database credentials)
PORT             = (leave default/auto)
```

**Important**: Use the **Internal Database URL** credentials if deploying backend on Render, or External if deploying elsewhere.

### 3.5 Deploy

1. Scroll down and click **Create Web Service**
2. Wait for deployment (~3-5 minutes)
3. Once deployed, note your **Backend URL** (e.g., `https://pet-adoption-backend.onrender.com`)

### 3.6 Test Backend

Visit your backend URL in a browser:
```
https://your-backend-url.onrender.com/auth.php
```

You should see JSON response or errors about missing data (which is normal).

---

## Step 4: Deploy Frontend on Vercel

### 4.1 Connect Repository

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New** → **Project**
3. Click **Import Git Repository**
4. Connect GitHub account (if not already connected)
5. Select `pet-adoption-platform` repository
6. Click **Import**

### 4.2 Configure Project Settings

```
Framework Preset: Vite
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

### 4.3 Add Environment Variables

Click **Environment Variables** and add:

```
VITE_API_BASE_URL = https://your-backend-url.onrender.com
```

Replace with your actual Render backend URL.

### 4.4 Deploy

1. Click **Deploy**
2. Wait for build to complete (~2-3 minutes)
3. Once deployed, you'll get a Vercel URL (e.g., `https://pet-adoption-platform.vercel.app`)

### 4.5 Test Frontend

Visit your Vercel URL and test the application!

---

## Step 5: Verify Deployment

### 5.1 Check Frontend
- ✅ Homepage loads
- ✅ Can browse pets
- ✅ Can navigate between pages

### 5.2 Check Backend Integration
- ✅ Can register new user
- ✅ Can login
- ✅ Can view pets
- ✅ Can submit lost/found reports

### 5.3 Test Admin Panel
- ✅ Admin login works
- ✅ Can view statistics
- ✅ Can manage pets
- ✅ Can manage reports

---

## 🔧 Troubleshooting

### Issue: CORS Errors

**Solution**: Make sure your backend URL in `VITE_API_BASE_URL` matches your actual Render backend URL.

### Issue: Database Connection Failed

**Solution**: 
1. Verify environment variables in Render backend service
2. Use Internal Database URL if backend is on Render
3. Check database is running in Render dashboard

### Issue: 404 on Frontend Routes

**Solution**: Vercel.json should handle this automatically. If not, check that `vercel.json` is in the `frontend` directory.

### Issue: Build Fails on Vercel

**Solution**:
1. Check that `Root Directory` is set to `frontend`
2. Verify `package.json` has all required dependencies
3. Check build logs in Vercel dashboard

### Issue: Images Not Loading

**Solution**: 
1. Ensure `assets/images/` folder is included in build
2. Check image paths in code are relative
3. Consider uploading images to a CDN for production

---

## 🔄 Updating Your Deployment

### Push Updates to GitHub

```bash
git add .
git commit -m "Your update description"
git push origin main
```

Both Vercel and Render will automatically detect changes and redeploy!

### Update Environment Variables

**Vercel**:
1. Go to Project Settings → Environment Variables
2. Edit existing or add new variables
3. Redeploy from Deployments tab

**Render**:
1. Go to your service → Environment
2. Edit or add variables
3. Click **Save Changes** (auto-redeploys)

---

## 📊 Monitoring Your Deployment

### Vercel
- View deployment logs in Vercel Dashboard
- Monitor web vitals and performance
- Check function logs

### Render
- View logs in Render Dashboard
- Monitor database usage
- Check service health status

---

## 🎉 Success!

Your Pet Adoption Platform is now live! 

- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`

Share the Vercel URL with your users!

---

## 🔒 Security Checklist

Before going fully public:
- [ ] Change default admin password
- [ ] Set up proper CORS origins
- [ ] Enable HTTPS (automatically done by Vercel/Render)
- [ ] Review database access controls
- [ ] Set up backup strategy for database
- [ ] Review error logging and monitoring
- [ ] Set up rate limiting (if needed)

---

## 💡 Next Steps

- Set up custom domain on Vercel
- Add analytics (Google Analytics, Plausible, etc.)
- Set up monitoring alerts
- Configure backups for database
- Add CDN for static assets
- Implement caching strategies

---



