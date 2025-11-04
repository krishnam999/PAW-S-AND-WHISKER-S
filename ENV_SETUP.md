# 🔧 Environment Variables Setup

## Overview

This project uses environment variables for configuration. **You don't need a `.env` file for local development** - the project uses default values built into the code.

However, for production deployment on Vercel and Render, you'll need to set environment variables in their dashboards.

---

## 📋 Environment Variables Reference

### Backend (Render)

Set these in your Render Web Service dashboard:

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `DB_HOST` | Database host | `localhost` or Render DB host | ✅ Yes |
| `DB_NAME` | Database name | `pet_adoption_db` | ✅ Yes |
| `DB_USER` | Database username | `root` or your DB user | ✅ Yes |
| `DB_PASS` | Database password | Your password | ✅ Yes |
| `PORT` | Server port | Auto-set by Render | ❌ No |

**Default Values (Local Development):**
```php
DB_HOST=localhost
DB_NAME=pet_adoption_db
DB_USER=root
DB_PASS=12345
```

### Frontend (Vercel)

Set this in your Vercel project dashboard:

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `VITE_API_BASE_URL` | Backend API URL | `https://pet-adoption-backend.onrender.com` | ✅ Yes |

---

## 🖥️ Local Development

### No `.env` File Needed!

For local development with XAMPP, the project uses **hardcoded defaults** in the code:

**Backend** (`backend/config/database.php`):
```php
$this->host = getenv('DB_HOST') ?: "localhost";
$this->db_name = getenv('DB_NAME') ?: "pet_adoption_db";
$this->username = getenv('DB_USER') ?: "root";
$this->password = getenv('DB_PASS') ?: "12345";
```

**Frontend** (`frontend/src/services/api.js`):
```javascript
// Automatically uses /api for localhost
if (hostname === 'localhost' || hostname === '127.0.0.1') {
  return '/api';
}
```

### If You Want to Use `.env` Locally

If you prefer using a `.env` file for local development:

1. Create a `.env` file in your project root:

```bash
# .env
DB_HOST=localhost
DB_NAME=pet_adoption_db
DB_USER=root
DB_PASS=12345
```

2. For the backend to read `.env` files, you'd need to install and configure a library like `vlucas/phpdotenv` (not currently included).

**Currently, the project reads environment variables directly via `getenv()`** which works with:
- System environment variables
- Render's environment configuration
- Apache environment variables (if configured)

---

## 🚀 Production Setup

### Render (Backend)

1. Go to your Render Web Service dashboard
2. Navigate to **Environment** tab
3. Add these variables:
   ```
   DB_HOST = [Your Render database host]
   DB_NAME = pet_adoption_db
   DB_USER = [Your database user]
   DB_PASS = [Your database password]
   ```
4. Click **Save Changes** (auto-redeploys)

**Getting Database Credentials from Render:**
- Go to your MySQL database service
- Copy the **Internal Database URL** (if backend on same account) or **External Database URL**
- Parse out the host, user, password

### Vercel (Frontend)

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add:
   ```
   VITE_API_BASE_URL = https://pet-adoption-backend.onrender.com
   ```
4. Select environment: **Production**, **Preview**, and **Development**
5. Click **Save**
6. Redeploy your project

---

## 🔍 How Environment Variables Work

### Backend (PHP)

The PHP backend uses `getenv()` to read environment variables:

```php
$this->host = getenv('DB_HOST') ?: "localhost";
```

- If `DB_HOST` is set → uses that value
- If not set → uses default "localhost"
- Works with: system env vars, Render env config, Apache env vars

### Frontend (React/Vite)

The frontend uses Vite's environment variable system:

```javascript
import.meta.env.VITE_API_BASE_URL
```

- Variables must start with `VITE_` to be exposed to client-side code
- Set in Vercel dashboard during build time
- Injected into the build automatically

---

## ✅ Verification

### Check if Environment Variables are Set

**Backend (in code or logs):**
```php
echo getenv('DB_HOST'); // Should output your DB host or empty
```

**Frontend (in browser console):**
```javascript
console.log(import.meta.env.VITE_API_BASE_URL);
```

---

## 📝 Example: Complete Production Setup

### Render Backend Environment Variables

```
DB_HOST = dpg-xxxxx-a.oregon-postgres.render.com
DB_NAME = pet_adoption_db
DB_USER = pet_user
DB_PASS = your_secure_password_here
```

### Vercel Frontend Environment Variable

```
VITE_API_BASE_URL = https://pet-adoption-backend.onrender.com
```

---

## ⚠️ Security Notes

1. **Never commit `.env` files** - Already in `.gitignore` ✅
2. **Use strong passwords** in production
3. **Don't share credentials** publicly
4. **Rotate passwords** regularly
5. **Use different passwords** for dev/staging/production

---

## 🆘 Troubleshooting

### "Connection error" on Render
→ Check `DB_HOST`, `DB_USER`, `DB_PASS` are correct in Render dashboard

### CORS errors
→ Verify `VITE_API_BASE_URL` points to correct backend URL

### "Environment variable not found"
→ Make sure variable is set in hosting dashboard and redeployed

---

## 📚 Additional Resources

- [Render Environment Variables](https://render.com/docs/environment-variables)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)

---

**Remember:** For local XAMPP development, you don't need any `.env` file - defaults are built in! 🎉


