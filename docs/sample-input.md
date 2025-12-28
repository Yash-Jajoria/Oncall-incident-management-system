📥 Sample Inputs
On-Call Incident Management System
1️⃣ Create User

POST

/users

{
  "name": "Yash Jajoria",
  "email": "yash.jajoria@example.com"
}


Sample Output

{
  "id": "b3f9a4e2-0d1e-4dcb-9c34-1a2f3b9e1234",
  "name": "Yash Jajoria",
  "email": "yash.jajoria@example.com"
}

2️⃣ Create Service

POST

/services

{
  "name": "Payments Service"
}


Sample Output

{
  "id": "a1c2d3e4-5678-90ab-cdef-112233445566",
  "name": "Payments Service"
}

3️⃣ Create On-Call Schedule

⚠️ Use a time range that includes the current time

POST

/oncall

{
  "serviceId": "a1c2d3e4-5678-90ab-cdef-112233445566",
  "userId": "b3f9a4e2-0d1e-4dcb-9c34-1a2f3b9e1234",
  "startTime": "2025-12-27T08:00:00Z",
  "endTime": "2025-12-27T23:59:59Z"
}


Sample Output

{
  "id": "oncall-8899-aabb-ccdd"
}

4️⃣ Get Current On-Call User

GET

/oncall/current/a1c2d3e4-5678-90ab-cdef-112233445566


Sample Output

{
  "id": "b3f9a4e2-0d1e-4dcb-9c34-1a2f3b9e1234",
  "name": "Yash Jajoria",
  "email": "yash.jajoria@example.com"
}

5️⃣ Trigger Incident 🚨

POST

/incidents/trigger

{
  "serviceId": "a1c2d3e4-5678-90ab-cdef-112233445566"
}


Sample Output

{
  "incidentId": "incident-4455-6677-8899"
}


📢 Backend Console

🚨 INCIDENT: incident-4455-6677-8899
📢 Alert sent to Yash Jajoria

6️⃣ Acknowledge Incident

POST

/incidents/incident-4455-6677-8899/acknowledge


Sample Output

{
  "message": "Acknowledged"
}

7️⃣ Resolve Incident

POST

/incidents/incident-4455-6677-8899/resolve


Sample Output

{
  "message": "Resolved"
}

8️⃣ Escalate Incident (Mock)

POST

/escalation/incident-4455-6677-8899


Sample Output

{
  "message": "Escalation simulated"
}


📢 Backend Console

⬆️ Escalation triggered for incident: incident-4455-6677-8899