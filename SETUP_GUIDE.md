# Smart Irrigation Controller - Setup Guide

## Step-by-Step Installation

### 1. Install Prerequisites

#### Install Node.js
- Download from https://nodejs.org/ (LTS version)
- Verify installation: `node --version` and `npm --version`

#### Install MongoDB
- **Option A - Local Installation:**
  - Download from https://www.mongodb.com/try/download/community
  - Install and start MongoDB service
  
- **Option B - MongoDB Atlas (Cloud - Recommended for beginners):**
  - Go to https://www.mongodb.com/cloud/atlas
  - Create free account
  - Create a free cluster
  - Get connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/irrigation`)

#### Install Angular CLI
```bash
npm install -g @angular/cli
```

---

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

Edit the `.env` file:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/irrigation
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/irrigation

# Get free API key from https://openweathermap.org/api
WEATHER_API_KEY=your_actual_api_key
CITY=Bangalore
COUNTRY_CODE=IN
```

**Getting Weather API Key (FREE):**
1. Go to https://openweathermap.org/api
2. Sign up for free account
3. Go to "API keys" section
4. Copy your key and paste in `.env` file

```bash
# Start the backend server
npm start
```

Backend will run on: http://localhost:3000

---

### 3. Frontend Setup

Open a NEW terminal/command prompt:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start Angular development server
ng serve
```

Frontend will run on: http://localhost:4200

---

## 4. Testing the Application

1. **Open Browser:** Go to http://localhost:4200
2. **Simulate Sensor Data:** Click "Simulate New Reading" button
3. **Check Weather:** Weather data loads automatically
4. **View Recommendation:** Smart algorithm shows whether to irrigate
5. **Control Irrigation:** 
   - Use "Turn ON/OFF" for manual control
   - Use "Execute Auto Decision" for smart control
6. **View Logs:** Scroll down to see irrigation history

---

## 5. How to Present to Faculty

### Project Overview
"This is a Smart Irrigation Controller built using the MEAN stack. It monitors soil humidity, integrates real-time weather data, and automatically decides when to irrigate crops."

### Technology Stack Explanation
- **MongoDB:** Stores sensor readings and irrigation logs
- **Express.js:** Provides REST APIs for communication
- **Angular:** Modern frontend framework for the dashboard
- **Node.js:** Server-side JavaScript runtime

### Smart Algorithm Logic
```
IF soil_humidity < 30%:
    IF rain_expected:
        Decision: DON'T IRRIGATE (save water)
    ELSE:
        Decision: IRRIGATE (crops need water)
ELSE:
    Decision: DON'T IRRIGATE (soil has enough moisture)
```

### Key Features to Highlight
1. **Real-time Monitoring:** Live soil humidity and temperature
2. **Weather Integration:** Uses OpenWeatherMap API
3. **Smart Decision Making:** Automated irrigation control
4. **Manual Override:** Allows manual control when needed
5. **Historical Logs:** Tracks all irrigation activities
6. **RESTful Architecture:** Clean API design
7. **Responsive UI:** Works on all devices

### Demo Flow
1. Show the dashboard with current readings
2. Simulate new sensor data
3. Explain the smart recommendation
4. Execute auto irrigation
5. Show the logs table with history

---

## Troubleshooting

### Backend won't start?
- Make sure MongoDB is running
- Check if port 3000 is available
- Verify `.env` file exists and has correct values

### Frontend shows errors?
- Run `npm install` again in frontend folder
- Clear browser cache
- Check if backend is running on port 3000

### No weather data?
- Verify your API key is correct in `.env`
- Check internet connection
- Free API keys have rate limits (60 calls/minute)

### MongoDB connection failed?
- If using local MongoDB, ensure service is running
- If using Atlas, check connection string and network access settings

---

## Project Structure Explanation

```
smart-irrigation/
├── backend/
│   ├── models/              # Database schemas
│   │   ├── Sensor.model.js  # Soil sensor data schema
│   │   └── Irrigation.model.js # Irrigation logs schema
│   ├── routes/              # API endpoints
│   │   ├── sensor.routes.js    # Sensor APIs
│   │   ├── weather.routes.js   # Weather APIs
│   │   └── irrigation.routes.js # Irrigation APIs
│   ├── server.js            # Main server file
│   └── package.json         # Dependencies
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   └── dashboard/  # Main dashboard component
│   │   │   ├── services/
│   │   │   │   └── api.service.ts # API calls to backend
│   │   │   ├── app.module.ts
│   │   │   └── app.component.ts
│   │   ├── index.html
│   │   └── styles.css
│   └── package.json
│
└── README.md
```

---

## API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/sensors/latest | Get latest sensor reading |
| GET | /api/sensors/history | Get last 24 hours data |
| POST | /api/sensors/simulate | Simulate new reading |
| GET | /api/weather/current | Get current weather |
| GET | /api/weather/forecast | Get 24-hour forecast |
| GET | /api/irrigation/status | Get current irrigation status |
| GET | /api/irrigation/recommendation | Get smart recommendation |
| POST | /api/irrigation/control | Control irrigation (on/off) |
| GET | /api/irrigation/logs | Get irrigation history |

---

## Faculty Questions & Answers

**Q: Why MEAN stack?**
A: MEAN uses JavaScript throughout (frontend & backend), making it efficient and easy to maintain. All technologies are modern, scalable, and industry-standard.

**Q: How does the smart algorithm work?**
A: It considers two factors: soil humidity and weather forecast. If soil is dry but rain is expected, it saves water by not irrigating.

**Q: Can this be used with real IoT sensors?**
A: Yes! The `/api/sensors/reading` endpoint can receive data from real ESP32/Arduino devices with soil moisture sensors.

**Q: How is this useful in agriculture?**
A: It saves water, reduces manual labor, prevents over-watering, and uses weather data for intelligent decisions.

**Q: What databases are used?**
A: MongoDB (NoSQL) with two collections: sensors (readings) and irrigations (logs).

---

## Future Enhancements

1. Add user authentication
2. Support multiple fields/zones
3. Historical data analytics with charts
4. Mobile app using Ionic
5. Email/SMS notifications
6. Connect to real IoT devices
7. AI-based crop-specific recommendations
8. Water consumption tracking

---

## Credits

Built as a MEAN Stack Lab Project demonstrating full-stack development and IoT integration concepts.

---

## Need Help?

- Check the main README.md for more information
- Review the code comments in each file
- Test each API endpoint individually using Postman
- Check browser console for frontend errors
- Check terminal for backend errors
