#!/bin/bash

echo "🚀 Evoltep - Quick Start Setup"
echo "=============================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found${NC}"
    echo "Download from: https://nodejs.org/"
    exit 1
fi

if ! command -v python3 &> /dev/null; then
    echo -e "${RED}✗ Python 3 not found${NC}"
    echo "Download from: https://python.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
echo -e "${GREEN}✓ Python found: $(python3 --version)${NC}"
echo ""

# Setup Frontend
echo "🎨 Setting up Frontend..."
cd frontend

if [ -f ".env.local" ]; then
    echo "  .env.local already exists"
else
    cp .env.example .env.local
    echo -e "${GREEN}  ✓ Created .env.local${NC}"
fi

echo "  Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}  ✓ Frontend ready${NC}"
else
    echo -e "${RED}  ✗ Frontend setup failed${NC}"
    exit 1
fi

cd ..
echo ""

# Setup Backend
echo "🧠 Setting up Backend..."
cd backend

if [ -f ".env.local" ]; then
    echo "  .env.local already exists"
else
    cp .env.example .env.local
    echo -e "${GREEN}  ✓ Created .env.local${NC}"
fi

# Create virtual environment
if [ ! -d "venv" ]; then
    echo "  Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

echo "  Installing dependencies..."
pip install -r requirements.txt

if [ $? -eq 0 ]; then
    echo -e "${GREEN}  ✓ Backend ready${NC}"
else
    echo -e "${RED}  ✗ Backend setup failed${NC}"
    exit 1
fi

cd ..
echo ""

# Summary
echo "=============================="
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo "=============================="
echo ""
echo "📌 Next Steps:"
echo ""
echo "1️⃣  Start Backend (in one terminal):"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python app.py"
echo ""
echo "2️⃣  Start Frontend (in another terminal):"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "3️⃣  Open in Browser:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://127.0.0.1:5000"
echo "   Admin:    http://localhost:5173/admin"
echo ""
echo "4️⃣  Test API:"
echo "   curl http://127.0.0.1:5000/api/health"
echo ""
echo "Happy coding! 🎉"
