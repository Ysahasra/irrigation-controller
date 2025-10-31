# Testing the Smart Irrigation Controller

## Quick Test Checklist

### ✅ Backend Tests

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Expected: `✅ MongoDB Connected` and `🚀 Server running on port 3000`

2. **Test Root Endpoint**
   - Open browser: http://localhost:3000
   - Should see: API information with endpoints

3. **Test Sensor Endpoint**
   - URL: http://localhost:3000/api/sensors/latest
   - Should return: Sensor data with humidity, temperature, timestamp

4. **Test Weather Endpoint**
   - URL: http://localhost:3000/api/weather/current
   - Should return: Weather data with temperature, description, etc.

5. **Test Irrigation Status**
   - URL: http://localhost:3000/api/irrigation/status
   - Should return: Current irrigation status (ON/OFF)

6. **Test Recommendation**
   - URL: http://localhost:3000/api/irrigation/recommendation
   - Should return: Smart recommendation with reason

### ✅ Frontend Tests

1. **Start Frontend**
   ```bash
   cd frontend
   ng serve
   ```
   Expected: `Compiled successfully` and running on http://localhost:4200

2. **Dashboard Loads**
   - Open: http://localhost:4200
   - Check: All cards visible (Sensor, Weather, Recommendation, Control, Logs)

3. **Sensor Data Display**
   - Check: Humidity percentage shows
   - Check: Temperature shows
   - Check: Progress bar animates

4. **Weather Data Display**
   - Check: City name shows
   - Check: Weather icon appears
   - Check: Temperature displays

5. **Recommendation Section**
   - Check: Shows irrigate or don't irrigate
   - Check: Reason is displayed
   - Check: Soil and rain info shown

6. **Control Buttons**
   - Check: ON/OFF buttons work
   - Check: Status updates after click
   - Check: Alert message appears

7. **Simulate Button**
   - Click: "Simulate New Reading"
   - Check: Sensor values change
   - Check: Alert confirms simulation

8. **Auto Execute**
   - Click: "Execute Auto Decision"
   - Check: Action logged
   - Check: Status updates

9. **Logs Table**
   - Check: Recent actions appear
   - Check: All columns populated
   - Check: Timestamps are recent

### ✅ Integration Tests

1. **Full User Flow**
   ```
   1. Open dashboard → Data loads
   2. Simulate sensor → Values update
   3. Check recommendation → Decision shown
   4. Execute auto → Logged in table
   5. Manual ON → Status changes
   6. Manual OFF → Status changes
   7. View logs → All actions listed
   ```

2. **Error Handling**
   - Stop backend → Frontend shows errors
   - Invalid API → Fallback data works
   - No MongoDB → Mock data returns

---

## Manual API Testing (Using Browser/Postman)

### 1. Get Latest Sensor Reading
```
GET http://localhost:3000/api/sensors/latest
```
**Expected Response:**
```json
{
  "humidity": 45,
  "temperature": 28,
  "timestamp": "2025-10-29T10:30:00.000Z"
}
```

### 2. Simulate Sensor Reading
```
POST http://localhost:3000/api/sensors/simulate
```
**Expected Response:**
```json
{
  "message": "Simulated reading created",
  "data": {
    "humidity": 35,
    "temperature": 27,
    "timestamp": "2025-10-29T10:31:00.000Z"
  }
}
```

### 3. Get Current Weather
```
GET http://localhost:3000/api/weather/current
```
**Expected Response:**
```json
{
  "city": "Bangalore",
  "temperature": 28,
  "humidity": 65,
  "description": "Partly cloudy",
  "icon": "02d",
  "rain": false
}
```

### 4. Get Smart Recommendation
```
GET http://localhost:3000/api/irrigation/recommendation
```
**Expected Response:**
```json
{
  "shouldIrrigate": true,
  "reason": "Soil humidity (25%) below threshold (30%)",
  "soilHumidity": 25,
  "rainExpected": false
}
```

### 5. Control Irrigation
```
POST http://localhost:3000/api/irrigation/control
Content-Type: application/json

{
  "status": "ON",
  "mode": "MANUAL"
}
```
**Expected Response:**
```json
{
  "status": "ON",
  "mode": "MANUAL",
  "reason": "Manual override",
  "soilHumidity": 25,
  "timestamp": "2025-10-29T10:35:00.000Z"
}
```

### 6. Get Irrigation Logs
```
GET http://localhost:3000/api/irrigation/logs
```
**Expected Response:**
```json
[
  {
    "status": "ON",
    "mode": "MANUAL",
    "reason": "Manual override",
    "soilHumidity": 25,
    "timestamp": "2025-10-29T10:35:00.000Z"
  },
  {
    "status": "OFF",
    "mode": "AUTO",
    "reason": "Soil humidity (55%) is adequate",
    "soilHumidity": 55,
    "timestamp": "2025-10-29T10:30:00.000Z"
  }
]
```

---

## Algorithm Test Cases

### Test Case 1: Low Humidity, No Rain
```
Input:
  soilHumidity = 25%
  rainExpected = false

Expected Output:
  shouldIrrigate = true
  reason = "Soil humidity (25%) below threshold (30%)"
```

### Test Case 2: Low Humidity, Rain Expected
```
Input:
  soilHumidity = 20%
  rainExpected = true

Expected Output:
  shouldIrrigate = false
  reason = "Low soil moisture but rain expected - skipping irrigation"
```

### Test Case 3: Adequate Humidity
```
Input:
  soilHumidity = 50%
  rainExpected = false

Expected Output:
  shouldIrrigate = false
  reason = "Soil humidity (50%) is adequate"
```

---

## Common Issues & Solutions

### Issue 1: Backend won't start
**Error:** `MongooseServerSelectionError`
**Solution:** 
- Check if MongoDB is running
- Verify MONGODB_URI in .env file
- Try MongoDB Atlas if local doesn't work

### Issue 2: Weather API returns errors
**Error:** `401 Unauthorized`
**Solution:**
- Verify WEATHER_API_KEY in .env
- Get new key from OpenWeatherMap
- App works with mock data if API fails

### Issue 3: Frontend can't connect to backend
**Error:** `HTTP Error` in browser console
**Solution:**
- Ensure backend is running on port 3000
- Check CORS is enabled in server.js
- Verify API URLs in api.service.ts

### Issue 4: Angular compilation errors
**Error:** `Module not found`
**Solution:**
```bash
cd frontend
rm -rf node_modules
npm install
```

### Issue 5: Port already in use
**Error:** `Port 3000 is already in use`
**Solution:**
- Change PORT in backend/.env to 3001
- Update frontend API URL accordingly
- Or kill process using port 3000

---

## Performance Testing

1. **Response Time**
   - All APIs should respond < 1 second
   - Dashboard should load < 3 seconds

2. **Data Refresh**
   - Auto-refresh every 30 seconds
   - Manual refresh instant

3. **Concurrent Users**
   - Multiple browsers can access simultaneously
   - MongoDB handles concurrent reads/writes

---

## For Faculty Demo

### Pre-Demo Checklist
- [ ] Backend running (green text in terminal)
- [ ] Frontend running (port 4200 open)
- [ ] MongoDB connected (see backend logs)
- [ ] Browser at http://localhost:4200
- [ ] Dashboard showing data
- [ ] Internet connected (for weather API)

### Demo Script
1. Show dashboard → "Real-time monitoring"
2. Simulate sensor → "IoT data simulation"
3. Check recommendation → "Smart algorithm"
4. Execute auto → "Automated control"
5. Manual control → "User override"
6. Show logs → "Historical tracking"
7. Show code → "Clean architecture"

### Backup Plan (If issues)
- Keep screenshots ready
- Have video recording
- Show code structure
- Explain architecture diagram

---

## Success Criteria

✅ Backend starts without errors
✅ Frontend compiles successfully
✅ All API endpoints return data
✅ Dashboard displays all sections
✅ Buttons trigger actions
✅ Logs update in real-time
✅ Algorithm logic works correctly
✅ Data persists in MongoDB

---

## Post-Testing

After successful testing:
1. ✅ Take screenshots of dashboard
2. ✅ Record short demo video
3. ✅ Export sample logs from database
4. ✅ Test on different browsers (Chrome, Firefox, Edge)
5. ✅ Test on mobile browser (responsive)
6. ✅ Document any issues found
7. ✅ Practice explaining the system

---

**Your project is ready for presentation! 🎉**
