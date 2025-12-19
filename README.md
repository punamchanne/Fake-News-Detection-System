# 📰 Fake News Detection System

A full-stack web application that uses Machine Learning to detect fake news articles in real-time. Built with React, Node.js, and Python FastAPI.

## ✨ Features

- **Real-time Fake News Detection** - Analyze news articles instantly using ML
- **Confidence Scoring** - Get probability scores for predictions
- **User Authentication** - Secure signup/signin with JWT
- **Prediction History** - Track past predictions (for logged-in users)
- **Modern UI** - Glassmorphism design with smooth animations
- **Responsive Design** - Works on desktop and mobile

## 🏗️ Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   React Frontend │ ──► │  Node.js Backend │ ──► │  FastAPI ML API  │
│   (Port 5173)   │     │   (Port 5000)   │     │   (Port 8000)   │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                              │
                              ▼
                        ┌───────────┐
                        │  MongoDB  │
                        │   Atlas   │
                        └───────────┘
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 5, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express.js, JWT, Mongoose |
| ML Service | Python, FastAPI, Scikit-learn, TF-IDF |
| Database | MongoDB Atlas |

## 📁 Project Structure

```
.
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   └── index.css       # Global styles
│   └── package.json
│
├── server/                 # Node.js Backend
│   ├── middleware/         # JWT auth middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── server.js           # Entry point
│   └── .env                # Environment variables
│
└── ml_service/             # Python ML Service
    ├── main.py             # FastAPI application
    ├── train_new_model.py  # Model training script
    ├── fake_news_model.pkl # Trained model
    ├── vectorizer.pkl      # TF-IDF vectorizer
    └── requirements.txt    # Python dependencies
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Python 3.8+
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/road2tec/Fake-news-Detection-text-and-video.git
cd New approcach
```

### 2. Setup ML Service

```bash
cd ml_service
pip install -r requirements.txt
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
ML_SERVICE_URL=http://localhost:8000
```

Start the server:
```bash
node server.js
```

### 4. Setup Frontend

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## 🔌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/signin` | Login user |
| GET | `/api/auth/user` | Get current user |

### News Prediction

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/news/predict` | Analyze news text |
| GET | `/api/news/history` | Get prediction history |

### ML Service

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/predict` | Get prediction |

## 📊 Model Training

The model uses TF-IDF vectorization with Logistic Regression. To retrain:

```bash
cd ml_service
python train_new_model.py
```

**Model Performance:**
- Accuracy: ~99%
- Features: TF-IDF (5000 max features)
- Algorithm: Logistic Regression

## 🎨 Screenshots

### Home Page
Modern glassmorphism design with animated elements.

### Prediction Result
Shows REAL/FAKE classification with confidence percentage.

### User Dashboard
Track your prediction history over time.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Punam Channe** - [GitHub](https://github.com/punamchanne)

---

⭐ Star this repo if you find it helpful!
