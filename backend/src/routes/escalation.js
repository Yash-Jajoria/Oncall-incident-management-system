const express = require("express");

const router = express.Router();

router.post("/:id", (req, res) => {
  console.log("⬆️ Escalation triggered for incident:", req.params.id);
  res.json({ message: "Escalation simulated" });
});

module.exports = router;
