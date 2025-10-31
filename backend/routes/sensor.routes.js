const express = require('express');
const router = express.Router();
const Sensor = require('../models/Sensor.model');

// Get latest sensor reading
router.get('/latest', async (req, res) => {
  try {
    const latestReading = await Sensor.findOne().sort({ timestamp: -1 });
    
    if (!latestReading) {
      // Return simulated data if no readings exist
      return res.json({
        humidity: Math.floor(Math.random() * 40) + 20, // 20-60%
        temperature: Math.floor(Math.random() * 15) + 20, // 20-35°C
        timestamp: new Date()
      });
    }
    
    res.json(latestReading);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get sensor history (last 24 hours)
router.get('/history', async (req, res) => {
  try {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const readings = await Sensor.find({ 
      timestamp: { $gte: oneDayAgo } 
    }).sort({ timestamp: -1 }).limit(50);
    
    res.json(readings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new sensor reading (simulates IoT device)
router.post('/reading', async (req, res) => {
  try {
    const { humidity, temperature } = req.body;
    
    const reading = new Sensor({
      humidity,
      temperature
    });
    
    await reading.save();
    res.status(201).json(reading);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Simulate sensor readings (for testing)
router.post('/simulate', async (req, res) => {
  try {
    const reading = new Sensor({
      humidity: Math.floor(Math.random() * 40) + 20, // 20-60%
      temperature: Math.floor(Math.random() * 15) + 20 // 20-35°C
    });
    
    await reading.save();
    res.status(201).json({ 
      message: 'Simulated reading created',
      data: reading 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
