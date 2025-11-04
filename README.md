# Pet Adoption Platform

A complete pet adoption website built with React frontend and PHP backend, designed to help pets find loving homes and reconnect lost pets with their families.

## 🚀 Features

- **Pet Adoption**: Browse and search for pets available for adoption
- **Lost Pets**: Report lost pets and help reunite them with their families
- **Found Pets**: Report found pets in the community
- **Admin Dashboard**: Manage pets, reports, and platform content
- **User Authentication**: Secure registration and login system

## 📋 Table of Contents

- [Local Development Setup (XAMPP)](#local-development-setup-xampp)
- [Production Deployment](#production-deployment)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)

## 🛠 Local Development Setup (XAMPP)

### Prerequisites
- XAMPP installed on your system
- Node.js and npm installed
- Git installed

### 1. Place Project in XAMPP
- Copy the entire `pet-adoption-platform` folder to your XAMPP `htdocs` directory

### 2. Start XAMPP Services
- Open XAMPP Control Panel
- Start **Apache** and **MySQL**

### 3. Database Setup
- Open browser and go to `http://localhost/phpmyadmin`
- Create a new database named `pet_adoption_db`
- Select the database and click **Import**
- Choose the file `database/schema.sql` from the project folder
- Click **Go** to import the database structure and sample data

### 4. Backend Configuration
- The database connection is configured for default XAMPP settings
- If you changed MySQL credentials, edit `backend/config/database.php`

### 5. Frontend Setup
```bash
# Navigate to frontend folder
cd htdocs/pet-adoption-platform/frontend

# Install dependencies
npm install

# Start development server
npm start
```

Visit `http://localhost:3000` to view the application.

## 🌐 Production Deployment

This project is designed to be deployed on **Vercel** (frontend) and **Render** (backend).

### Prerequisites
- GitHub account
- Vercel account ([vercel.com](https://vercel.com))
- Render account ([render.com](https://render.com))
- MySQL database (Render or external)

### Deployment Steps

#### 1. Push to GitHub
```bash
# Initialize git repository (if not already)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Pet Adoption Platform"

# Create repository on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/pet-adoption-platform.git
git branch -M main
git push -u origin main
```

#### 2. Deploy Database on Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **New** → **MySQL**
3. Configure:
   - **Name**: pet-adoption-db
   - **Database**: pet_adoption_db
   - **User**: pet_user (or your preference)
   - **Plan**: Free
4. Click **Create Database**
5. Copy the **Internal Database URL** (you'll need this for the backend)
6. Import database schema:
   - Copy the contents of `database/schema.sql`
   - Go to Render Database → **Connect** tab
   - Use the provided credentials to connect via MySQL client
   - Import the schema

#### 3. Deploy Backend on Render

1. In Render Dashboard, click **New** → **Web Service**
2. Connect your GitHub repository
3. Configure:
   - **Name**: pet-adoption-backend
   - **Root Directory**: backend
   - **Runtime**: PHP
   - **Build Command**: `echo "No build needed for PHP"`
   - **Start Command**: `php backend/start.php`
4. Add Environment Variables:
   - `DB_HOST`: Your Render database host
   - `DB_NAME`: pet_adoption_db
   - `DB_USER`: Your database user
   - `DB_PASS`: Your database password
5. Click **Create Web Service**
6. Note your backend URL (e.g., `https://pet-adoption-backend.onrender.com`)

#### 4. Deploy Frontend on Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   - `VITE_API_BASE_URL`: Your Render backend URL (e.g., `https://pet-adoption-backend.onrender.com`)
6. Click **Deploy**
7. Note your frontend URL

#### 5. Update Frontend API URL (if needed)

If you need to manually set the API URL:
1. Go to Vercel Project Settings → Environment Variables
2. Add `VITE_API_BASE_URL` with your Render backend URL
3. Redeploy

### Environment Variables Reference

#### Backend (Render)
```
DB_HOST=your-database-host
DB_NAME=pet_adoption_db
DB_USER=your-database-user
DB_PASS=your-database-password
```

#### Frontend (Vercel)
```
VITE_API_BASE_URL=https://your-backend-url.onrender.com
```

---

## 🏗 Tech Stack

### Frontend
- **React 18**: UI library
- **React Router**: Navigation
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **React DOM**: Rendering

### Backend
- **PHP 8+**: Server-side scripting
- **MySQL**: Database
- **PDO**: Database access
- **Apache**: Web server (local)

### Deployment
- **Vercel**: Frontend hosting
- **Render**: Backend and database hosting

---

## 📁 Project Structure

```
pet-adoption-platform/
├── assets/                 # Static assets (images, CSS)
├── backend/               # PHP backend
│   ├── admin/            # Admin dashboard
│   ├── api/              # API endpoints
│   ├── config/           # Configuration files
│   └── start.php         # Render startup script
├── database/             # Database schema
├── frontend/             # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   └── services/     # API services
│   ├── vercel.json       # Vercel configuration
│   └── package.json
├── .gitignore           # Git ignore rules
├── render.yaml          # Render configuration
└── README.md           # This file
```

---

## 🔒 Security Notes

- Never commit `.env` files or sensitive credentials
- Use environment variables for all production configuration
- Default admin password should be changed in production
- Implement proper CORS policies for production
- Use HTTPS in production

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## 📧 Support

For support, please open an issue in the GitHub repository.

---

## 📚 Additional Documentation

For more detailed information, check out:
- **[QUICK_START.md](QUICK_START.md)** - Quick 10-minute deployment guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment instructions
- **[ENV_SETUP.md](ENV_SETUP.md)** - Environment variables guide
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Deployment checklist
- **[CHANGES.md](CHANGES.md)** - Summary of all changes made
