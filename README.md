# 🌱 Smart Irrigation Controller

A full-stack **MEAN Stack** web application for intelligent irrigation management that monitors soil humidity, integrates real-time weather data, and controls irrigation automatically using smart algorithms.

![MEAN Stack](https://img.shields.io/badge/Stack-MEAN-green)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

> 💡 **Academic Project** - Developed as part of MEAN Stack Lab coursework to demonstrate full-stack development, IoT concepts, and smart agriculture solutions.

---

## ✨ Features
- 📊 **Real-time Soil Monitoring** - Live soil humidity and temperature tracking
- ☁️ **Weather Integration** - Current weather and forecast via OpenWeatherMap API
- 🧠 **Smart Decision Making** - Automated irrigation based on soil moisture and weather
- 💧 **Manual Override** - User can manually control irrigation
- 📋 **Historical Logs** - Complete irrigation activity tracking
- ⚙️ **Settings Management** - Full CRUD operations for configuration
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🔄 **Auto-refresh** - Real-time data updates every 30 seconds

## Technology Stack
- **MongoDB**: Database for storing sensor readings and logs
- **Express.js**: Backend REST API
- **Angular**: Frontend dashboard
- **Node.js**: Server runtime

## Project Structure
```
smart-irrigation/
├── backend/          # Node.js + Express backend
├── frontend/         # Angular frontend
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Angular CLI (`npm install -g @angular/cli`)

### Backend Setup
1. Navigate to backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` file with your configurations
4. Start server: `npm start`

### Frontend Setup
1. Navigate to frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start Angular app: `ng serve`
4. Open browser at `http://localhost:4200`

## How It Works
1. **Soil Humidity Sensor** sends data to the backend
2. **Weather API** provides current and forecast data
3. **Smart Algorithm** decides if irrigation is needed:
   - If soil humidity < 30% → Irrigate
   - If rain expected in 24hrs → Skip irrigation
   - Manual override always available
4. **Dashboard** displays all data in real-time

## API Endpoints
- `GET /api/sensors/latest` - Get latest sensor reading
- `GET /api/sensors/history` - Get historical data
- `GET /api/weather/current` - Get current weather
- `POST /api/irrigation/control` - Control irrigation (on/off)
- `GET /api/irrigation/logs` - Get irrigation logs

## Environment Variables
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/irrigation
WEATHER_API_KEY=your_openweathermap_api_key
CITY=YourCity
```

## For Faculty Presentation
This project demonstrates:
- Full-stack MEAN architecture
- RESTful API design
- Real-time data monitoring
- External API integration
- IoT simulation for smart agriculture
