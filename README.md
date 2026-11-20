# NEXUS AI: National Emergency Intelligence, Coordination & Unified Response System

> **Tagline**: *Every Second Matters. Every Signal Saves Lives.*  
> **Classification**: National-Level Emergency Management Platform (Free & Open Source Software)

---

## 📌 Project Overview

**NEXUS AI** is an AI-powered emergency management and disaster response system designed to process citizen signals (voice in Kannada/Hindi/English, photos, videos, and GPS coordinates) in real-time. It coordinates resource allocation, tracks response teams, predicts incident severity, and deduplicates multi-source reports using locally hosted AI models.

### Strict Open-Source Architecture:
- ❌ **No Paid APIs**: No AWS, Azure, GCP, OpenAI, Claude, or Gemini paid subscriptions.
- ✅ **Local AI Inference**: YOLO11 (Computer Vision), faster-whisper (Multilingual Speech), Hugging Face Transformers (NLP), XGBoost (Severity Prediction), Sentence Transformers (Semantic Similarity), and Ollama (Local RAG Assistant).
- ✅ **Local Geospatial**: OpenStreetMap, Leaflet, PostGIS, and OSRM (Open Source Routing Machine).

---

## 🏛 System Architecture & Monorepo Structure

```text
nexus-ai/
├── backend/
│   ├── app/
│   │   ├── api/v1/           # API endpoints (Auth, Incidents, Reports, AI, Allocation, WS)
│   │   ├── core/             # Configuration, Database engine, JWT Security
│   │   ├── models/           # 12 SQLAlchemy normalized domain models
│   │   ├── schemas/          # Pydantic v2 schemas
│   │   ├── services/         # Business logic and dispatch services
│   │   └── websockets/       # ConnectionManager & real-time broadcast hub
│   ├── tests/                # Automated pytest test suites
│   ├── requirements.txt      # Python dependencies
│   └── main.py               # FastAPI entrypoint
├── frontend/
│   ├── src/
│   │   ├── components/       # Shared UI components
│   │   ├── portals/
│   │   │   ├── citizen/      # Citizen emergency reporting & status tracking
│   │   │   ├── command/      # Command center GIS operations & AI assistant
│   │   │   └── rescue/       # Rescue team routing & field dispatch
│   │   ├── services/         # Offline sync & API clients
│   │   ├── types/            # TypeScript interfaces
│   │   ├── App.tsx           # Multi-portal root application
│   │   └── main.tsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── ai_engine/
│   ├── vision/               # YOLO11 disaster object detection & fallbacks
│   ├── speech/               # faster-whisper multilingual audio transcription
│   ├── nlp/                  # IndicBERT entity & emergency parameter extraction
│   ├── severity/             # XGBoost priority classifier (P0-P3) & rule fallback
│   ├── duplicate_detection/  # Spatio-temporal & semantic report clustering
│   └── assistant/            # Ollama database-grounded RAG command assistant
├── database/
│   ├── migrations/           # Alembic database migrations
│   └── seed_data.py          # Pre-populated demonstration dataset
├── infrastructure/
│   ├── docker/
│   │   ├── Dockerfile.backend
│   │   ├── Dockerfile.frontend
│   │   └── nginx.conf
├── docs/                     # Architecture, specifications, and demo scripts
├── docker-compose.yml        # Docker composition (Backend, Frontend, Postgres, Redis, Ollama)
├── .env.example              # Environment variables template
└── README.md
```

---

## 💾 Database Schema (12 Normalized Entities)

1. `users`: Citizens, Operators, Rescue Personnel, and Administrators.
2. `locations`: High-precision latitude/longitude with district, city, landmark & spatial index.
3. `incident_groups`: Clusters of related emergency reports for duplicate grouping.
4. `incidents`: Emergency tickets with P0-P3 priority, status lifecycle, severity scores, and audit trail.
5. `reports`: Citizen raw submissions across web, mobile, voice (KN/HI/EN), and offline-sync.
6. `evidence`: Multi-modal files (photos, audio notes, video) with SHA-256 integrity verification.
7. `ai_analyses`: Vision, speech, NLP, severity, and duplicate analysis results with model versioning.
8. `rescue_teams`: Field units with granular capability tagging, capacity, and current assignment.
9. `assignments`: Dispatches linking teams to incidents with distance, travel time, and recommendation scores.
10. `notifications`: Real-time alerts across channels.
11. `audit_logs`: Tamper-evident administrative action history.
12. `model_registry`: Versioned AI weights, active flags, and transparent fallback strategies.

---

## 🚀 Getting Started (Windows 11 / Local Development)

### 1. Prerequisites
- **Python**: 3.11+ (Python 3.13 supported)
- **Node.js**: v18+ (Node v22 tested)
- **Git**

### 2. Environment Configuration
Copy `.env.example` to `.env`:
```powershell
cp .env.example .env
```

### 3. Backend Setup & Database Seeding
```powershell
# 1. Install backend dependencies
pip install -r backend/requirements.txt

# 2. Initialize database schema & seed initial test dataset
python database/seed_data.py

# 3. Start FastAPI development server
uvicorn backend.main:app --reload --port 8000
```
- API Documentation (Swagger): `http://127.0.0.1:8000/docs`
- System Status Diagnostic: `http://127.0.0.1:8000/api/v1/system-status`

### 4. Frontend Setup
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 🐳 Docker Deployment

To launch the full stack with PostgreSQL (PostGIS), Redis, FastAPI backend, and Nginx frontend:
```bash
docker compose up -d
```
To include optional local Ollama LLM service:
```bash
docker compose --profile optional-ai up -d
```

---

## 🧪 Testing

Run automated tests:
```powershell
# Run backend database & API test suites
python -m pytest backend/tests/ -v

# Run frontend typecheck & production build
cd frontend
npm run build
```
