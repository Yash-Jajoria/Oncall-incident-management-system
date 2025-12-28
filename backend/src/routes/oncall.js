const express = require("express");
const { v4: uuid } = require("uuid");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const id = uuid();
  const { serviceId, userId, startTime, endTime } = req.body;

  db.run(
    "INSERT INTO oncall_schedules VALUES (?, ?, ?, ?, ?)",
    [id, serviceId, userId, startTime, endTime],
    () => res.json({ id })
  );
});

router.get("/current/:serviceId", (req, res) => {
  const now = new Date().toISOString();

  db.get(
    `SELECT u.* FROM oncall_schedules o
     JOIN users u ON u.id = o.user_id
     WHERE o.service_id = ?
     AND ? BETWEEN o.start_time AND o.end_time`,
    [req.params.serviceId, now],
    (err, row) => {
      res.json(row || { message: "No on-call user" });
    }
  );
});

module.exports = router;
