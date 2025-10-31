const express = require('express');
const router = express.Router();
const Irrigation = require('../models/Irrigation.model');
const Sensor = require('../models/Sensor.model');
const axios = require('axios');

// Smart irrigation decision algorithm
async function shouldIrrigate() {
  try {
    // Get latest soil humidity
    const latestSensor = await Sensor.findOne().sort({ timestamp: -1 });
    const soilHumidity = latestSensor ? latestSensor.humidity : 50;
    
    // Get weather forecast
    let rainExpected = false;
    try {
      const weatherResponse = await axios.get('http://localhost:3000/api/weather/forecast');
      rainExpected = weatherResponse.data.rainExpected;
    } catch (error) {
      console.log('Weather check failed, assuming no rain');
    }
    
    // Decision logic
    const HUMIDITY_THRESHOLD = 30; // Irrigate if below 30%
    
    let decision = {
      shouldIrrigate: false,
      reason: '',
      soilHumidity,
      rainExpected
    };
    
    if (soilHumidity < HUMIDITY_THRESHOLD) {
      if (rainExpected) {
        decision.shouldIrrigate = false;
        decision.reason = 'Low soil moisture but rain expected - skipping irrigation';
      } else {
        decision.shouldIrrigate = true;
        decision.reason = `Soil humidity (${soilHumidity}%) below threshold (${HUMIDITY_THRESHOLD}%)`;
      }
    } else {
      decision.shouldIrrigate = false;
      decision.reason = `Soil humidity (${soilHumidity}%) is adequate`;
    }
    
    return decision;
  } catch (error) {
    console.error('Irrigation decision error:', error);
    return {
      shouldIrrigate: false,
      reason: 'Error in decision making',
      soilHumidity: 0,
      rainExpected: false
    };
  }
}

// Get smart recommendation
router.get('/recommendation', async (req, res) => {
  try {
    const decision = await shouldIrrigate();
    res.json(decision);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Control irrigation (manual or auto)
router.post('/control', async (req, res) => {
  try {
    const { status, mode } = req.body; // status: 'ON'/'OFF', mode: 'AUTO'/'MANUAL'
    
    const latestSensor = await Sensor.findOne().sort({ timestamp: -1 });
    let reason = '';
    
    if (mode === 'AUTO') {
      const decision = await shouldIrrigate();
      reason = decision.reason;
    } else {
      reason = 'Manual override';
    }
    
    const irrigationLog = new Irrigation({
      status: status.toUpperCase(),
      mode: mode.toUpperCase(),
      reason,
      soilHumidity: latestSensor ? latestSensor.humidity : null,
      weatherCondition: 'Unknown'
    });
    
    await irrigationLog.save();
    res.status(201).json(irrigationLog);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get irrigation logs
router.get('/logs', async (req, res) => {
  try {
    const logs = await Irrigation.find()
      .sort({ timestamp: -1 })
      .limit(20);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get current irrigation status
router.get('/status', async (req, res) => {
  try {
    const latestLog = await Irrigation.findOne().sort({ timestamp: -1 });
    
    if (!latestLog) {
      return res.json({ 
        status: 'OFF', 
        mode: 'AUTO',
        lastUpdated: new Date() 
      });
    }
    
    res.json({
      status: latestLog.status,
      mode: latestLog.mode,
      reason: latestLog.reason,
      lastUpdated: latestLog.timestamp
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
