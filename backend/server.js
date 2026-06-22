const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Middleware for JWT verification
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return next();

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
  } catch (err) {
    console.error('Token verification failed:', err.message);
  }
  next();
};

app.use(verifyToken);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Satellite data endpoint
app.get('/api/satellite', (req, res) => {
  res.json({
    satelliteId: process.env.SATELLITE_ID || '19881201TRANTRONGKHAKENNYKHIA',
    status: 'operational',
    realityLayers: 30,
    dataStreams: 40,
    encryption: 'AES-256',
    authentication: 'JWT',
    timestamp: new Date().toISOString(),
  });
});

// Generate token endpoint
app.post('/api/auth/token', (req, res) => {
  const token = jwt.sign(
    { id: process.env.SATELLITE_ID, iat: Date.now() },
    process.env.SECRET_KEY,
    { expiresIn: '24h' }
  );
  res.json({ token });
});

// Data stream endpoint (example)
app.get('/api/streams', (req, res) => {
  res.json({
    streams: [
      'twitter',
      'newsapi',
      'coingecko',
      'openweathermap',
      'nasa',
    ],
    count: 40,
    status: 'active',
  });
});

// Serve static frontend files
const frontendBuildPath = path.join(__dirname, 'public');
app.use(express.static(frontendBuildPath));

// Catch-all for frontend routing
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendBuildPath, 'index.html'), (err) => {
    if (err) {
      res.status(404).json({ error: 'Not found' });
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🛰️ Satellite backend running on port ${PORT}`);
  console.log(`📡 Frontend served at http://localhost:${PORT}`);
});
