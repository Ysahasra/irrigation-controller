# HOW TO RUN THE PROJECT

## ✅ Step 1: Start Backend Server

Open a NEW PowerShell terminal and run:

```powershell
cd C:\Users\manic\OneDrive\Desktop\Aishu\backend
node server.js
```

**Expected Output:**
```
✅ MongoDB Connected
🚀 Server running on port 3000
```

**If MongoDB Error:**
- The app will work with MOCK DATA for demo!
- Or install MongoDB: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas (free cloud): https://mongodb.com/cloud/atlas

---

## ✅ Step 2: Start Frontend Server

Open ANOTHER NEW PowerShell terminal and run:

```powershell
cd C:\Users\manic\OneDrive\Desktop\Aishu\frontend
npm start
```

**Expected Output:**
```
✔ Browser application bundle generation complete.
** Angular Live Development Server is listening on localhost:4200 **
```

Wait for compilation to complete (may take 1-2 minutes first time)

---

## ✅ Step 3: Open Browser

Go to: **http://localhost:4200**

You should see your Smart Irrigation Dashboard! 🌱💧

---

## 🔧 Common Issues & Fixes

### Issue: Backend won't start
**Solution:** Backend will run even without MongoDB (uses mock data)
Just make sure you're in the `backend` folder and run `node server.js`

### Issue: Frontend compilation errors
**Solution:** 
```powershell
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install --legacy-peer-deps
npm start
```

### Issue: Port already in use
**Solution:** 
- Kill the process or use different ports
- Backend: Change PORT in `.env`
- Frontend: Run `ng serve --port 4201`

---

## 📋 Quick Commands

**Backend (Terminal 1):**
```powershell
cd C:\Users\manic\OneDrive\Desktop\Aishu\backend
node server.js
```

**Frontend (Terminal 2):**
```powershell
cd C:\Users\manic\OneDrive\Desktop\Aishu\frontend
npm start
```

**Open Browser:**
```
http://localhost:4200
```

---

## ✨ Testing the App

Once both servers are running:

1. ✅ Click "Simulate New Reading" - generates fake sensor data
2. ✅ Check "Smart Recommendation" - shows if irrigation needed
3. ✅ Click "Turn ON/OFF" - manual control
4. ✅ Click "Execute Auto Decision" - smart automation
5. ✅ View "Irrigation Logs" - see history

**Everything works offline with MOCK DATA!**

---

## 🎓 For Faculty Demo

1. Start both servers (2 terminals)
2. Open browser to localhost:4200
3. Show the dashboard
4. Simulate sensor readings
5. Explain the smart algorithm
6. Demonstrate manual and auto control
7. Show the logs table

**The app demonstrates:**
- ✅ Full MEAN stack
- ✅ RESTful APIs
- ✅ Database operations (MongoDB)
- ✅ External API integration (Weather)
- ✅ Smart IoT decision making
- ✅ Responsive UI

---

## 🆘 Need Help?

If you see errors, please share:
1. The exact error message
2. Which terminal (backend or frontend)
3. Screenshot if possible

I'll help you fix it! 🚀
