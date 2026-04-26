# 🔍 FairLens — Unbiased AI Decision Platform

> **Ensuring Fairness and Detecting Bias in Automated Decisions**

FairLens is a production-level, full-stack AI fairness auditing and bias mitigation platform designed for organizations, developers, and researchers to detect, analyze, visualize, and mitigate bias in automated decision-making systems.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │───▶│  Node.js Backend │───▶│  Python ML API  │
│   (Vite + TW)   │    │   (Express)      │    │   (FastAPI)     │
│   Port: 5173    │    │   Port: 3001     │    │   Port: 8000    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

### ML Microservice
```bash
cd ml-service
pip install -r requirements.txt
python app/main.py
```

## ✨ Features

| Module | Description |
|--------|-------------|
| 📊 Dashboard | Overview with metrics, charts, and quick actions |
| 📤 Smart Upload | Drag-and-drop CSV/JSON with auto-detection of sensitive attributes |
| 🔍 Bias Detection | Disparate Impact, Statistical Parity, Equal Opportunity metrics |
| 🔮 Simulation | What-if analysis to test fairness impact |
| 🧠 Explainable AI | SHAP & LIME visual explanations |
| ⚖️ Model Compare | Accuracy vs fairness tradeoff scatter plots |
| 🛡️ Mitigation | Re-weighting, resampling, feature removal |
| ⚠️ Risk Scoring | Unified ethical risk score with recommendations |
| 💬 AI Chat | Conversational assistant for bias insights |
| 📄 Reports | PDF compliance report generator |
| 🎮 Scenario Mode | Preloaded real-world datasets (loan, hiring, healthcare) |
| 📈 Monitoring | Continuous bias trend tracking with alerts |

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4, Framer Motion, Recharts
- **Backend:** Node.js, Express, JWT, Multer
- **ML Service:** Python, FastAPI, scikit-learn, SHAP, LIME
- **Design:** Glassmorphism, dark/light mode, responsive

## 📄 License

MIT License — Built for Hackathon 2026
