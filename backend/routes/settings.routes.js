const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings.model');

// CREATE - Add new setting
router.post('/', async (req, res) => {
  try {
    const { name, description, value } = req.body;
    
    const setting = new Settings({
      name,
      description,
      value
    });
    
    await setting.save();
    res.status(201).json(setting);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// READ - Get all settings
router.get('/', async (req, res) => {
  try {
    const settings = await Settings.find().sort({ updatedAt: -1 });
    
    // Return default settings if none exist
    if (settings.length === 0) {
      return res.json([
        {
          _id: 'default1',
          name: 'Humidity Threshold',
          description: 'Minimum soil humidity before irrigation',
          value: '30',
          updatedAt: new Date()
        },
        {
          _id: 'default2',
          name: 'Irrigation Duration',
          description: 'Duration of irrigation in minutes',
          value: '15',
          updatedAt: new Date()
        },
        {
          _id: 'default3',
          name: 'Check Interval',
          description: 'How often to check sensors (minutes)',
          value: '30',
          updatedAt: new Date()
        }
      ]);
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ - Get single setting by ID
router.get('/:id', async (req, res) => {
  try {
    const setting = await Settings.findById(req.params.id);
    
    if (!setting) {
      return res.status(404).json({ error: 'Setting not found' });
    }
    
    res.json(setting);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE - Update setting by ID
router.put('/:id', async (req, res) => {
  try {
    const { name, description, value } = req.body;
    
    const setting = await Settings.findByIdAndUpdate(
      req.params.id,
      { name, description, value, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!setting) {
      return res.status(404).json({ error: 'Setting not found' });
    }
    
    res.json(setting);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Delete setting by ID
router.delete('/:id', async (req, res) => {
  try {
    const setting = await Settings.findByIdAndDelete(req.params.id);
    
    if (!setting) {
      return res.status(404).json({ error: 'Setting not found' });
    }
    
    res.json({ message: 'Setting deleted successfully', setting });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
