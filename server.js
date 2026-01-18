const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Store the latest data from Flutter app
let latestData = {
  message: '',
  timestamp: null
};

// Endpoint for Flutter app to send data
app.post('/nodemcu/api/send', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ 
      success: false, 
      error: 'Message is required' 
    });
  }
  
  latestData = {
    message: message,
    timestamp: new Date().toISOString()
  };
  
  console.log('Received from Flutter:', message);
  
  res.json({ 
    success: true, 
    message: 'Data received successfully',
    data: latestData
  });
});

// Endpoint for NodeMCU to poll/fetch data
app.get('/nodemcu/api/receive', (req, res) => {
  res.json({
    success: true,
    data: latestData
  });
});

// Health check endpoint
app.get('/nodemcu/api/health', (req, res) => {
  res.json({ status: 'running', timestamp: new Date().toISOString() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Access it via: http://YOUR_SERVER_IP:${PORT}`);
});