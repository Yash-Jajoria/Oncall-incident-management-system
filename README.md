# On-Call Incident Management System

A minimal on-call incident management system inspired by tools like PagerDuty.  
This project demonstrates core incident response mechanics including on-call scheduling, incident triggering, alert routing, escalation, and lifecycle management.

---

## Features

- Define on-call ownership for services
- Trigger incidents manually via UI or API
- Route alerts to the correct on-call engineer
- Track incident lifecycle (Triggered → Acknowledged → Resolved)
- Mock alerting and escalation
- Simple React dashboard

---

## Architecture

Frontend (React)
|
| REST APIs
|
Backend (Node.js + Express)
|
SQLite Database




- Frontend runs on `localhost:3001`
- Backend runs on `localhost:3000`
- Alerts are mocked using console logs

---

## Tech Stack

- Backend: Node.js, Express
- Database: SQLite
- Frontend: React
- API Testing: Postman

---

## Setup Instructions

### Backend
```bash
cd backend
npm install
npm start


## design 
## Overview
This system models a simplified incident response workflow similar to PagerDuty, focusing on clarity and correctness rather than scale.

---

## Core Components

### 1. Backend
Responsible for:
- On-call resolution
- Incident lifecycle management
- Alert routing and escalation

### 2. Frontend
A lightweight React dashboard used to:
- Trigger incidents
- Visualize incident state
- Interact with backend APIs

---

## Data Model

### Entities
- User
- Service
- OnCallSchedule
- Incident

The system uses normalized relational tables to maintain clarity and extensibility.

---

## Incident Lifecycle

TRIGGERED → ACKNOWLEDGED → RESOLVED


Each transition is handled via explicit APIs.

---

## Alerting Strategy

Alerts are mocked using console logs.  
This design allows easy future integration with real notification services.

---

## Trade-offs

| Decision | Reason |
|--------|--------|
| SQLite | Zero configuration |
| Mock alerts | Explicitly allowed |
| Time windows | Simpler than rotations |
| REST APIs | Clarity & debuggability |

---

## Failure Handling

- Incident created even if no on-call user exists
- Escalation simulated if not acknowledged
- Duplicate ACKs allowed (known limitation)

---

## Conclusion
The design prioritizes simplicity, extensibility, and clean system thinking.

