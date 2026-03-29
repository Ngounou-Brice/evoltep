# 🚀 Evoltep - Full Stack Project

> **Evolving Technology, Empowering People**  
> A professional full-stack portfolio website showcasing modern web development practices.

## 📋 Project Structure

```
evoltep-project/
├── frontend/                  # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Page components (Admin, etc.)
│   │   ├── hooks/            # Custom React hooks
│   │   ├── data/             # Static data and constants
│   │   ├── assets/           # Images, fonts, etc.
│   │   ├── styles/           # Global CSS and Tailwind
│   │   ├── App.jsx           # Root component
│   │   └── main.jsx          # Entry point
│   ├── public/               # Static assets
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
├── backend/                  # Flask API
│   ├── app.py               # Main Flask application
│   ├── requirements.txt      # Python dependencies
│   ├── uploads/             # User uploaded files
│   ├── data.json            # JSON data storage
│   └── config/              # Configuration files
├── docs/                    # Documentation
├── .gitignore
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animations
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Python 3.8+** - Programming language
- **Flask 2.3** - Web framework
- **Flask-CORS** - Cross-origin requests
- **python-dotenv** - Environment variables
- **Gunicorn** - WSGI server

## ✨ Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Admin dashboard for project management
- ✅ Project portfolio with image uploads
- ✅ Contact form with email notifications
- ✅ Smooth animations and transitions
- ✅ SEO optimized
- ✅ Production-ready architecture

## 🚀 Quick Start

### Prerequisites
- **Node.js** ≥ 18.0.0
- **npm** ≥ 9.0.0
- **Python** ≥ 3.8

### Local Development

#### 1. Clone/Setup Project
```bash
# Navigate to project directory
cd evoltep-project
```

#### 2. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
# Opens at http://localhost:5173
```

#### 3. Backend Setup
```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env.local

# Run Flask server
python app.py
# Server runs at http://127.0.0.1:5000
```

#### 4. Verify Connection
```bash
# Test API health check
curl http://127.0.0.1:5000/api/health

# Should return:
# {"status": "ok", "timestamp": "..."}
```

## 📖 API Documentation

### Base URL
- **Development:** `http://127.0.0.1:5000/api`
- **Production:** `https://evoltep-api.onrender.com/api`

### Endpoints

#### Health Check
```
GET /api/health
Response: { "status": "ok", "timestamp": "..." }
```

#### Projects
```
GET    /api/projects              # Get all projects
GET    /api/projects/<id>         # Get single project
POST   /api/projects              # Create project (multipart form-data)
PUT    /api/projects/<id>         # Update project (multipart form-data)
DELETE /api/projects/<id>         # Delete project
```

#### Hero Section
```
GET  /api/hero              # Get hero data
POST /api/hero              # Update hero (multipart form-data)
```

#### Data
```
GET /api/data              # Get all site data
```

## 🔧 Build & Deployment

### Frontend Build
```bash
cd frontend

# Development build
npm run dev

# Production build
npm run build
# Output: dist/

# Preview production build
npm run preview
```

### Backend Build
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Production server
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 🌐 Deployment

### Frontend Deployment (Vercel)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
cd frontend
vercel --prod
```

3. **Environment Variables**
```
VITE_API_URL=https://evoltep-api.onrender.com
```

### Backend Deployment (Render)

1. **Create Render Account** → https://render.com

2. **New Web Service**
   - Connect GitHub repository
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn -w 4 -b 0.0.0.0:$PORT app:app`

3. **Set Environment Variables**
```
FLASK_ENV=production
SECRET_KEY=your-secret-key
ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
```

4. **Deploy** → Render automatically deploys on push

## 📝 Environment Variables

### Frontend (.env.local)
```
VITE_API_URL=http://127.0.0.1:5000
```

### Backend (.env.local)
```
FLASK_ENV=development
PORT=5000
HOST=0.0.0.0
ALLOWED_ORIGINS=http://localhost:5173
UPLOAD_FOLDER=uploads
DATA_FILE=data.json
```

## 🔒 Security Best Practices

1. **Never commit .env files** - Use .env.example as template
2. **Protect sensitive data** - Don't expose API keys
3. **Validate inputs** - Server-side validation for all data
4. **CORS configuration** - Whitelist allowed origins
5. **File upload security** - Validate file types and sizes
6. **HTTPS** - Always use in production
7. **Admin password** - Change default credentials

## 📊 Admin Dashboard

Access the admin panel at `/admin`

**Default Password:** `Admin123` (Change in production!)

Features:
- Edit hero section title and background
- Create, update, and delete projects
- Manage project details and images
- View all site data

## 🐛 Troubleshooting

### CORS Errors
**Problem:** Request blocked by CORS
**Solution:** 
- Check `ALLOWED_ORIGINS` in backend `.env.local`
- Ensure frontend URL matches

### API Not Responding
**Problem:** Cannot connect to backend
**Solution:**
- Verify backend is running on `http://127.0.0.1:5000`
- Check `VITE_API_URL` in frontend `.env.local`
- Check network tab in browser DevTools

### Build Errors
**Problem:** `npm run build` fails
**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Python Import Errors
**Problem:** Module not found errors
**Solution:**
```bash
# Ensure virtual environment is activated
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Reinstall dependencies
pip install --upgrade -r requirements.txt
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Flask Documentation](https://flask.palletsprojects.com)
- [Render.com Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)

## 📄 License

© 2025 Evoltep. All rights reserved.

---

Built with ❤️ in Cameroon 🇨🇲 — *Evolving Technology, Empowering People*
