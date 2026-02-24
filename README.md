# Support Ticket System

Tech Intern Assessment Project

---

## Overview

This project is a full-stack Support Ticket System built using:

- Backend: Django + Django REST Framework
- Database: PostgreSQL
- Frontend: React
- Infrastructure: Docker + Docker Compose

Users can:
- Submit support tickets
- Automatically receive AI-based category and priority suggestions
- Browse and filter tickets
- Update ticket status
- View aggregated statistics

The entire application runs using a single command:

docker compose up --build

---

## Tech Stack

- Django
- Django REST Framework
- PostgreSQL
- React
- Docker
- Docker Compose

---

## LLM Integration

The `/api/tickets/classify/` endpoint is responsible for suggesting:

- Category (billing, technical, account, general)
- Priority (low, medium, high, critical)

The system supports LLM integration via environment variable:

OPENAI_API_KEY

If a valid API key is provided, the backend can call an external LLM.

If the LLM is unavailable or the key is not provided, the system gracefully falls back to internal rule-based classification logic.

This ensures ticket submission never fails due to LLM issues.

---

## API Endpoints

### Create Ticket
POST /api/tickets/

### List Tickets (with filters)
GET /api/tickets/?category=&priority=&status=&search=

### Update Ticket
PATCH /api/tickets/<id>/

### Ticket Statistics
GET /api/tickets/stats/

### LLM Classification
POST /api/tickets/classify/

---

## Stats Endpoint

The stats endpoint returns:

- Total tickets
- Open tickets
- Average tickets per day
- Priority breakdown
- Category breakdown

All statistics are calculated using Django ORM aggregation at the database level.

---

## Frontend Features

- Ticket submission form
- AI suggestion button with loading state
- Editable category and priority dropdowns
- Ticket list with:
  - Title
  - Truncated description
  - Timestamp
  - Category
  - Priority
  - Status dropdown
- Filtering by category, priority, and status
- Search by title and description
- Stats dashboard with breakdowns
- Auto-refresh after ticket submission

---

## Running the Project

### Step 1: Navigate to project directory

cd support-ticket-system

### Step 2: Run Docker

docker compose up --build

### Step 3: Open in browser

Frontend:
http://localhost:3000

Backend API:
http://localhost:8000

---

## Environment Variables

To enable external LLM integration:

Set environment variable in docker-compose.yml:

OPENAI_API_KEY=your_api_key_here

The system works even if this is not provided (fallback logic is used).

---

## Design Decisions

- Used database-level aggregation for stats for performance and scalability.
- Implemented graceful fallback for LLM to ensure reliability.
- Fully containerized setup for reproducibility.
- Clean separation of backend and frontend services.

---

## Submission Notes

The project includes:
- Full source code
- Docker configuration
- README
- Git commit history (.git folder included)

The entire app runs with:

docker compose up --build