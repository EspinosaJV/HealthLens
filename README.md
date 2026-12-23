
# HealthLens

An evidence-based health information platform designed to help users understand health-related questions through trusted medical sources.

## Project Overview

HealthLens aims to make reliable health information more accessible by retrieving relevant evidence from trusted medical publications and presenting understandable explanations with supporting references.

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- Axios

### Backend
- Python
- FastAPI
- Uvicorn

### Planned Technologies
- SQLite
- Scikit-learn (TF-IDF information retrieval)
- Ollama (optional local language model)

## Current Features

- React frontend setup
- FastAPI backend
- Frontend-to-backend communication
- Health check endpoint
- Health question submission endpoint
- Initial question submission interface

## Project Structure

```text
HealthLens/
├── backend/
│   └── main.py
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md
```

## Running Locally

### Backend

```powershell
cd backend
.\venv\Scripts\Activate.ps1
python -m uvicorn main:app --reload
```

### Frontend

```powershell
cd frontend
npm run dev
```

Frontend: http://localhost:5173

Backend: http://127.0.0.1:8000

API Documentation: http://127.0.0.1:8000/docs

## Disclaimer

HealthLens is an educational project and is not intended to diagnose medical conditions or replace professional medical advice.
