const express = require("express");
const { v4: uuid } = require("uuid");
const db = require("../db");
const { now } = require("../utils/time");

const router = express.Router();

router.post("/trigger", (req, res) => {
  const id = uuid();
  const { serviceId } = req.body;

  db.run(
    "INSERT INTO incidents VALUES (?, ?, ?, ?, ?, ?)",
    [id, serviceId, "TRIGGERED", now(), null, null],
    () => {
      db.get(
        `SELECT u.name FROM oncall_schedules o
         JOIN users u ON u.id = o.user_id
         WHERE o.service_id = ?
         AND ? BETWEEN o.start_time AND o.end_time`,
        [serviceId, now()],
        (err, user) => {
          console.log("INCIDENT:", id);
          if (user) console.log(`Alert sent to ${user.name}`);
          else console.log("No on-call user");
          res.json({ incidentId: id });
        }
      );
    }
  );
});

router.post("/:id/acknowledge", (req, res) => {
  db.run(
    "UPDATE incidents SET status=?, acknowledged_at=? WHERE id=?",
    ["ACKNOWLEDGED", now(), req.params.id],
    () => res.json({ message: "Acknowledged" })
  );
});

router.post("/:id/resolve", (req, res) => {
  db.run(
    "UPDATE incidents SET status=?, resolved_at=? WHERE id=?",
    ["RESOLVED", now(), req.params.id],
    () => res.json({ message: "Resolved" })
  );
});

module.exports = router;
