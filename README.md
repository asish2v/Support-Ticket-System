
---

### 3. Statistics Dashboard

The stats endpoint returns:

- Total tickets
- Open tickets
- Average tickets per day
- Priority breakdown
- Category breakdown

All aggregation is performed using Django ORM database-level queries.

No Python loops are used for aggregation.

---

### 4. LLM Integration

The system includes an AI classification endpoint.

How it works:

1. User enters ticket description
2. Frontend calls `/api/tickets/classify/`
3. Backend sends prompt to LLM API
4. LLM returns suggested category and priority
5. Dropdowns are auto-filled
6. User can override before submitting

Graceful fallback:
- If the LLM fails
- If API key is missing
- If invalid response is returned

Ticket submission still works normally.

The API key is configured via environment variable and is not hardcoded.

---

## Frontend Features

- Ticket creation form
- AI Suggest button with loading state
- Editable category and priority dropdowns
- Search bar
- Filter by category, priority, and status
- Ticket status update dropdown
- Stats dashboard auto-refresh
- No full page reloads

---

## Docker Setup

The entire system runs with:
docker-compose up --build


Docker services include:

- PostgreSQL database
- Django backend (runs migrations automatically)
- React frontend
- Environment variable configuration for LLM API key

No manual setup steps are required.

---

## How To Run

### Step 1: Add Environment Variable

In the `.env` file:

GEMINI_API_KEY=your_api_key_here

(Replace with your actual Gemini API key.)

---

### Step 2: Start Application

From project root:
docker-compose up --build


---

### Step 3: Open Application

Frontend:

https://localhost:3000

Backend API:
http://localhost:8000/api/tickets/

## Project Structure

support-ticket-system/
│
├── backend/
├── frontend/
├── docker-compose.yml
├── .env
├── README.md
└── .git/



---

## Commit History

The repository contains incremental commits reflecting:

- Backend setup
- CRUD API implementation
- Stats aggregation
- LLM integration
- Frontend development
- Docker containerization

---

## Design Decisions

- Separated classification endpoint from ticket creation
- Used database-level aggregation for performance
- Implemented graceful LLM failure handling
- Containerized entire stack for reproducibility
- Ensured system works without hardcoded secrets

---

## Notes

- The application works end-to-end with Docker.
- The LLM feature depends on a valid API key.
- Ticket submission works even if the LLM fails.

---

Submitted as part of the Tech Intern Assessment.