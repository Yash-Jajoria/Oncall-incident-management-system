⚙️ Backend – On-Call Incident Management System

This is the Node.js + Express backend for the On-Call Incident Management System.
It handles on-call resolution, incident lifecycle management, and alert routing.

✨ Responsibilities

- Manage users and services
- Store on-call schedules
- Resolve current on-call owner based on time
- Trigger incidents
- Handle incident lifecycle:
- Triggered
- Acknowledged
- Resolved
- Simulate alerting and escalation

🏗️ Tech Stack

- Node.js
- Express.js
- SQLite (local persistence)
- UUID for ID generation

📂 Folder Structure
backend/
├── db/
│   └── database.js         # SQLite connection & schema
├── routes/
│   ├── users.js            # User APIs
│   ├── services.js         # Service APIs
│   ├── oncall.js           # On-call schedule APIs
│   ├── incidents.js        # Incident lifecycle APIs
│   └── escalation.js       # Mock escalation
├── utils/
│   └── alert.js            # Alert simulation logic
├── server.js               # Express app entry point
├── package.json
└── README.md

⚙️ Setup & Run
Prerequisites

Node.js v18+ recommended

npm

Install Dependencies
npm install

Start Server
npm start


Backend runs at:

http://localhost:3000

🗄️ Data Model
User
{
  "id": "UUID",
  "name": "String",
  "email": "String"
}

Service
{
  "id": "UUID",
  "name": "String"
}

OnCallSchedule
{
  "id": "UUID",
  "serviceId": "UUID",
  "userId": "UUID",
  "startTime": "ISO Date",
  "endTime": "ISO Date"
}

Incident
{
  "id": "UUID",
  "serviceId": "UUID",
  "status": "TRIGGERED | ACKNOWLEDGED | RESOLVED",
  "createdAt": "ISO Date"
}

🔌 API Overview
- Users
- POST /users
- GET /users
Services
- POST /services
- GET /services
On-Call
- POST /oncall
- GET /oncall/current/:serviceId
Incidents
- POST /incidents/trigger
- POST /incidents/:id/acknowledge
- POST /incidents/:id/resolve
Escalation (Mock)
POST /escalation/:incidentId

🚨 Alerting Strategy

Alerts are mocked using console logs:

🚨 INCIDENT: <incident-id>
📢 Alert sent to <user>


This design allows easy future integration with:

- Email
- SMS
- Slack
- PagerDuty-like services

🧪 Testing

- APIs tested using Postman
- Edge case sample inputs provided

Frontend uses REST calls
No authentication required

⚠️ Known Limitations

- No authentication or authorization
- No multi-level escalation
- No incident deduplication
- No audit logs
- Single on-call user per service

🔮 Future Improvements

- Escalation policies
- Schedule rotations & overrides
- Incident history & analytics
- Authentication & RBAC
- Real alert integrations

🧠 Design Notes

- SQLite chosen for zero-config setup
- REST APIs for clarity and debuggability
- Explicit state transitions for incidents
- Time-based on-call resolution

👤 Author

Yash Jajoria