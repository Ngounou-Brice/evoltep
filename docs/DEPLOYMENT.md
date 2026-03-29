# 🚀 Deployment Guide

Complete step-by-step instructions to deploy Evoltep to production.

## Table of Contents
1. [Frontend Deployment (Vercel)](#frontend-deployment-vercel)
2. [Backend Deployment (Render)](#backend-deployment-render)
3. [Domain Configuration](#domain-configuration)
4. [Post-Deployment Checks](#post-deployment-checks)

---

## Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

```bash
cd frontend

# Ensure build works locally
npm run build

# Check for any errors
```

### Step 2: Deploy to Vercel

#### Option A: Using Vercel CLI
```bash
# Install Vercel CLI globally (one-time)
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
cd frontend
vercel --prod
```

#### Option B: Using Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Sign up / Log in
3. Click **"Add New..." → "Project"**
4. Import GitHub repository (if using Git)
5. Configure:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:**
     ```
     VITE_API_URL=https://evoltep-api.onrender.com
     ```
6. Click **"Deploy"**

### Step 3: Set Environment Variables

1. Go to Vercel Dashboard → Your Project → Settings
2. Click **"Environment Variables"**
3. Add:
   ```
   Name: VITE_API_URL
   Value: https://your-backend-url.onrender.com
   ```
4. Redeploy: Click "Deployments" → "Redeploy" on latest

---

## Backend Deployment (Render)

### Step 1: Prepare Backend

```bash
# Verify requirements.txt is complete
cat backend/requirements.txt

# Should include:
# Flask==2.3.3
# Flask-CORS==4.0.0
# python-dotenv==1.0.0
# Werkzeug==2.3.7
# gunicorn==21.2.0
```

### Step 2: Create Render Service

1. Go to [render.com](https://render.com)
2. Sign up / Log in
3. Click **"New +" → "Web Service"**
4. Connect GitHub repository
5. Configure:
   - **Name:** `evoltep-api`
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn -w 4 -b 0.0.0.0:$PORT app:app`
   - **Root Directory:** `backend` (if deploying from monorepo)

### Step 3: Set Environment Variables

In Render Dashboard → Your Service → Environment:

```
FLASK_ENV=production
SECRET_KEY=<generate-a-strong-random-key>
PORT=5000
ALLOWED_ORIGINS=https://your-frontend.vercel.app,https://your-domain.com
UPLOAD_FOLDER=uploads
DATA_FILE=data.json
```

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Render will automatically deploy
3. Monitor deployment logs
4. Once "Live" → Get your service URL (e.g., `https://evoltep-api.onrender.com`)

---

## Domain Configuration

### Option 1: Custom Domain on Vercel

1. **Vercel Dashboard → Your Project → Settings → Domains**
2. Add custom domain (e.g., `evoltep.com`)
3. Follow DNS instructions provided
4. Wait for SSL certificate (automatic, ~5-10 minutes)

### Option 2: Custom Domain on Render

1. **Render Dashboard → Your Service → Settings → Custom Domains**
2. Add custom domain
3. Update DNS records (CNAME or A record) as shown
4. SSL auto-configured

### Update Frontend API URL

Once backend is live:

1. Vercel Dashboard → Frontend Project → Settings → Environment Variables
2. Update:
   ```
   VITE_API_URL=https://api.your-domain.com
   ```
3. Redeploy frontend

---

## Post-Deployment Checks

### ✅ Verify Frontend

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Check:
   - ✓ Page loads without errors
   - ✓ Navigation works
   - ✓ Animations display smoothly
   - ✓ Responsive design (mobile/tablet)

### ✅ Verify Backend

```bash
# Test health endpoint
curl https://your-backend-url.onrender.com/api/health

# Should return:
# {"status": "ok", "timestamp": "..."}
```

### ✅ Verify API Connection

1. Open frontend in browser
2. Open DevTools (F12) → Network tab
3. Navigate site and check:
   - ✓ API calls are successful (200 status)
   - ✓ CORS errors don't appear
   - ✓ Data loads correctly

### ✅ Test Features

- [ ] Admin page loads (`/admin`)
- [ ] Can login to admin (password: `Admin123`)
- [ ] Can create new project
- [ ] Can upload project image
- [ ] Can update project details
- [ ] Can delete project
- [ ] Contact form sends data
- [ ] All pages load correctly

---

## Troubleshooting Deployment

### Issue: CORS Errors in Console
**Solution:**
```
1. Check backend ALLOWED_ORIGINS environment variable
2. Ensure it includes your frontend domain
3. Redeploy backend after changing
```

### Issue: API Calls 404
**Solution:**
```
1. Verify backend is running (check Render logs)
2. Verify VITE_API_URL points to correct backend URL
3. Check API endpoint paths match backend routes
```

### Issue: Images Not Loading
**Solution:**
```
1. Check uploads folder exists in backend
2. Verify file paths in data.json are correct
3. Check file permissions on server
```

### Issue: Build Fails on Vercel
**Solution:**
```
1. Check build logs in Vercel dashboard
2. Ensure all dependencies installed locally first
3. Check for syntax errors: npm run build locally
4. Clear build cache: Vercel → Settings → Advanced → Clear Cache
```

### Issue: Build Fails on Render
**Solution:**
```
1. Check Render deployment logs
2. Verify requirements.txt has all dependencies
3. Ensure Python version compatible (3.8+)
4. Check for hardcoded paths in code
```

---

## Monitoring & Maintenance

### Monitor Backend Performance
- Render Dashboard → Metrics tab
- Check CPU, memory, bandwidth usage

### Monitor Frontend Performance
- Vercel Dashboard → Analytics tab
- Check response times and error rates

### Update Dependencies

```bash
# Frontend
cd frontend
npm outdated              # Check for updates
npm update               # Update packages
npm audit fix            # Fix vulnerabilities

# Backend
cd backend
pip list --outdated      # Check for updates
pip install --upgrade package-name
```

### Backup Data

```bash
# Download data.json from backend
curl https://your-backend-url.onrender.com/uploads/ > data-backup.json

# Or manually download via Render file browser
```

---

## Scaling & Optimization

### Frontend Optimization
- Vercel automatically optimizes builds
- Monitor bundle size: `npm run build`
- Use image optimization where possible

### Backend Optimization
- Upgrade Render plan for more resources
- Monitor Render metrics dashboard
- Add caching headers if needed

---

## Security Checklist

- [ ] Change admin password in code before deployment
- [ ] Set strong `SECRET_KEY` in backend
- [ ] Enable HTTPS (automatic on Vercel & Render)
- [ ] Whitelist domains in CORS settings
- [ ] Validate all form inputs server-side
- [ ] Never commit `.env` files
- [ ] Use environment variables for secrets
- [ ] Monitor logs for suspicious activity
- [ ] Regular security updates to dependencies

---

## Support

For deployment issues:
- **Vercel:** https://vercel.com/docs
- **Render:** https://render.com/docs
- **Flask:** https://flask.palletsprojects.com

Good luck! 🚀
