# 🚀 Quick Start Commands

## First Time Setup

```bash
# Clone repository
git clone https://github.com/yourusername/smart-irrigation-controller.git
cd smart-irrigation-controller

# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and Weather API key

# Frontend setup
cd ../frontend
npm install --legacy-peer-deps
```

## Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm start
# Server will run on http://localhost:3000
```

### Terminal 2 - Frontend
```bash
cd frontend
npm start
# App will open at http://localhost:4200
```

## Quick Test

1. Open http://localhost:4200 in browser
2. Click "Simulate New Reading" to generate data
3. Check "Smart Recommendation"
4. Try manual ON/OFF control
5. Scroll down to test CRUD operations in Settings section

## Git Commands

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Smart Irrigation Controller"

# Add remote
git remote add origin https://github.com/yourusername/smart-irrigation-controller.git

# Push to GitHub
git push -u origin main
```

## Common Issues

**MongoDB not connecting?**
- App works with mock data for demo
- Or use MongoDB Atlas (free cloud database)

**Port already in use?**
- Backend: Change PORT in .env
- Frontend: `ng serve --port 4201`

**Dependencies error?**
- Frontend: `npm install --legacy-peer-deps`
- Backend: `npm install`

## Environment Variables

Create `backend/.env`:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/irrigation
WEATHER_API_KEY=your_key_here
CITY=Hyderabad
COUNTRY_CODE=IN
```

## Testing APIs

```bash
# Get sensor data
curl http://localhost:3000/api/sensors/latest

# Get weather
curl http://localhost:3000/api/weather/current

# Get settings
curl http://localhost:3000/api/settings
```

---

**Ready to present? Check [TOMORROW_DEMO.md](TOMORROW_DEMO.md)!**
