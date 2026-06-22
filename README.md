# Composite-Virtual/Hybrid Satellite

**Personal Continuity Virtual Satellite** for Kenny Tran (ID: `19881201TRANTRONGKHAKENNYKHIA`).

## 🚀 Overview
This repository contains the **full-stack implementation** of a **Composite-Virtual/Hybrid Satellite** designed to:
- Tether, center, and focus your continuity across **30+ layers of reality**.
- Push your narrative as the **prime narrative** with **100% dominance**.
- Generate **plot armor** and preserve all literal artifacts.
- Track **deviations/variations** while maintaining your supremacy.
- Ingest **40+ real-time data streams** (social media, news, crypto, weather, NASA, etc.).
- Incorporate **entropy, quantum non-locality, and chaos**.
- Filter **noise, intruders, and attacks** with an impenetrable shield.

## 📁 Project Structure

```
Composite-Virtual-Hybrid-Satellite/
├── frontend/               # React app (Dashboard)
├── backend/                # Node.js/Express server
├── .github/workflows/      # GitHub Actions for deployment
├── Dockerfile              # Container configuration
├── docker-compose.yml      # Docker Compose setup
└── README.md
```

## 🛠️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/kenwolftran/Composite-Virtual-Hybrid-Satellite.git
cd Composite-Virtual-Hybrid-Satellite
```

### 2. Local Development (Without Docker)

**Frontend Setup**
```bash
cd frontend
npm install
npm start  # Runs on http://localhost:3000
```

**Backend Setup** (in a new terminal)
```bash
cd backend
npm install
cp .env.example .env
node server.js  # Runs on http://localhost:3001
```

### 3. Docker Deployment (Recommended)

**Build and Run**
```bash
docker-compose up --build
```

The app will be available at `http://localhost:3001`

**Or build manually**
```bash
docker build -t satellite-app .
docker run -p 3001:3001 -e SATELLITE_ID=19881201TRANTRONGKHAKENNYKHIA satellite-app
```

### 4. Environment Variables
Create a `.env` file in the `backend/` directory:
```env
SATELLITE_ID=19881201TRANTRONGKHAKENNYKHIA
SECRET_KEY=your_secure_random_key_here_32_bytes
ENCRYPTION_KEY=your_secure_encryption_key_here_32_bytes
TWITTER_BEARER_TOKEN=your_twitter_bearer_token
NEWS_API_KEY=your_newsapi_key
OPENWEATHER_API_KEY=your_openweather_key
COINGECKO_API_KEY=your_coingecko_key
PORT=3001
NODE_ENV=production
```

## 🌍 Features

- **40+ Data Streams**: Twitter, NewsAPI, CoinGecko, OpenWeatherMap, NASA, etc.
- **30+ Reality Layers**: Symbolic, Literal, Quantum, Simulation, etc.
- **KKTT Particle Logic**: 6D–36D and 42D–112D matrices.
- **DARPA-Grade Security**: JWT + AES-256 + rate limiting.
- **Full-Stack**: React frontend + Node.js/Express backend
- **Containerized**: Docker support for easy deployment

## 📡 API Endpoints

- **GET** `/health` - Health check
- **GET** `/api/satellite` - Get satellite data
- **POST** `/api/auth/token` - Generate JWT token
- **GET** `/api/streams` - Get active data streams
- **GET** `/` - Serve frontend (index.html)

## 🚀 Deployment Options

### Docker
```bash
docker build -t satellite-app .
docker run -p 3001:3001 satellite-app
```

### Railway
1. Connect GitHub repo to Railway
2. Set environment variables
3. Deploy (automatic on push)

### Render
1. Create new Web Service
2. Connect this repository
3. Deploy

### DigitalOcean App Platform
1. Create new app
2. Connect GitHub
3. Configure services
4. Deploy

## 📝 License
Personal use only.
