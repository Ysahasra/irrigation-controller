const express = require('express');
const router = express.Router();
const axios = require('axios');

const API_KEY = process.env.WEATHER_API_KEY;
const CITY = process.env.CITY || 'Bangalore';
const COUNTRY_CODE = process.env.COUNTRY_CODE || 'IN';

// Get current weather
router.get('/current', async (req, res) => {
  try {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      // Return mock data if API key not configured
      return res.json({
        city: CITY,
        temperature: 28,
        humidity: 65,
        description: 'Partly cloudy',
        icon: '02d',
        rain: false
      });
    }

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY},${COUNTRY_CODE}&appid=${API_KEY}&units=metric`
    );
    
    const data = response.data;
    const weatherData = {
      city: data.name,
      temperature: Math.round(data.main.temp),
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      rain: data.weather[0].main.toLowerCase().includes('rain')
    };
    
    res.json(weatherData);
  } catch (error) {
    console.error('Weather API Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

// Get weather forecast (5 day / 3 hour)
router.get('/forecast', async (req, res) => {
  try {
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      // Return mock data if API key not configured
      return res.json({
        rainExpected: false,
        forecast: [
          { time: '15:00', temp: 29, rain: false },
          { time: '18:00', temp: 27, rain: false },
          { time: '21:00', temp: 24, rain: false }
        ]
      });
    }

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${CITY},${COUNTRY_CODE}&appid=${API_KEY}&units=metric&cnt=8`
    );
    
    const forecasts = response.data.list;
    const rainExpected = forecasts.some(f => 
      f.weather[0].main.toLowerCase().includes('rain')
    );
    
    const forecastData = {
      rainExpected,
      forecast: forecasts.slice(0, 3).map(f => ({
        time: new Date(f.dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        temp: Math.round(f.main.temp),
        rain: f.weather[0].main.toLowerCase().includes('rain'),
        description: f.weather[0].description
      }))
    };
    
    res.json(forecastData);
  } catch (error) {
    console.error('Weather Forecast Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch forecast data' });
  }
});

module.exports = router;
