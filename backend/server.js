const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/irrigation', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
const sensorRoutes = require('./routes/sensor.routes');
const weatherRoutes = require('./routes/weather.routes');
const irrigationRoutes = require('./routes/irrigation.routes');
const settingsRoutes = require('./routes/settings.routes');

app.use('/api/sensors', sensorRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/irrigation', irrigationRoutes);
app.use('/api/settings', settingsRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Smart Irrigation Controller API',
    version: '1.0.0',
    endpoints: {
      sensors: '/api/sensors',
      weather: '/api/weather',
      irrigation: '/api/irrigation',
      settings: '/api/settings'
    }
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
