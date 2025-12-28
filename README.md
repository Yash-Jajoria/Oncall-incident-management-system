🖥️ Frontend – On-Call Incident Management System

This is the React frontend for the On-Call Incident Management System.
It provides a simple dashboard to interact with backend APIs and demonstrate the complete incident lifecycle.

✨ Features

- Create users and services
- Assign on-call ownership
- Trigger incidents
- Acknowledge incidents
- Resolve incidents
- Display generated IDs for tracking

The UI is intentionally minimal to keep focus on system design and backend logic.

🏗️ Tech Stack

- React (Create React App)
- JavaScript (ES6+)
- Fetch API
- Plain CSS (no UI framework)

📂 Folder Structure
frontend/
├── public/
│   └── index.html
├── src/
│   ├── api.js          # Backend API wrapper
│   ├── App.js          # Main UI component
│   ├── styles.css      # Global styles
│   └── index.js        # React entry point
├── package.json
└── README.md

⚙️ Setup & Run
Prerequisites

Node.js v18+ recommended

Backend running on http://localhost:3000

Install Dependencies
npm install

Start Frontend
npm start


Runs at:

http://localhost:3001

🔌 Backend Integration

The frontend communicates with the backend via REST APIs.

API Configuration

src/api.js

export async function api(endpoint, method = "GET", body) {
  const res = await fetch(endpoint, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : null
  });
  return res.json();
}

Proxy Setup

package.json

"proxy": "http://localhost:3000"


This avoids CORS issues during local development.

🧪 Usage Flow

- Create a user
- Create a service
- Assign the user as on-call
- Trigger an incident
- Acknowledge the incident
- Resolve the incident

All actions invoke backend APIs and display returned IDs.

🎨 UI Design Philosophy

- Card-based layout
- Clear separation of setup and incident lifecycle
- Minimal visual noise
- Easy to demo and explain
- This mirrors real-world internal tooling dashboards.

⚠️ Known Limitations

- No authentication
- No incident history list
- No real notifications (alerts are mocked)
- Single on-call user per service

🔮 Future Improvements

Incident list & status badges

- Auto refresh / polling
- Authentication
- Dark mode
- Slack / Email notifications

🧠 Notes for Evaluators

This frontend is designed to support and demonstrate backend system behavior, not to be a production UI.
Focus is on correctness, clarity, and end-to-end flow.

👤 Author

Yash Jajoria