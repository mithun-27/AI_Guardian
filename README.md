# AI Guardian

AI Guardian is a production-grade AI safety middleware and control room designed to monitor and manage AI agent actions.

## Key Features
- **Real-time Monitoring**: Intercept and evaluate AI agent actions before execution.
- **Risk Scoring**: Evaluate potential risks using hybrid scoring (rule-based + LLM analysis).
- **Human-in-the-Loop**: Enable manual approval for high-risk actions.
- **Audit Logging**: Maintain detailed logs for compliance and security forensics.

## Setup

### Backend
1. Create a virtual environment: `python -m venv venv`
2. Install dependencies: `pip install -r requirements.txt`
3. Configure `.env` with `DATABASE_URL` and `GEMINI_API_KEY`.
4. Initialize database: `python backend/init_db.py`
5. Run server: `uvicorn backend.main:app --reload`

### Frontend
1. Navigate to `/frontend`: `cd frontend`
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
