const express = require("express");
const { v4: uuid } = require("uuid");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const id = uuid();
  const { name, email } = req.body;

  db.run(
    "INSERT INTO users VALUES (?, ?, ?)",
    [id, name, email],
    () => res.json({ id, name, email })
  );
});

module.exports = router;
