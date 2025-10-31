const mongoose = require('mongoose');

const irrigationSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['ON', 'OFF'],
    required: true
  },
  mode: {
    type: String,
    enum: ['AUTO', 'MANUAL'],
    default: 'AUTO'
  },
  reason: {
    type: String,
    default: ''
  },
  soilHumidity: {
    type: Number
  },
  weatherCondition: {
    type: String
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Irrigation', irrigationSchema);
