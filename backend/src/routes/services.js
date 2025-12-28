const express = require("express");
const { v4: uuid } = require("uuid");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const id = uuid();
  const { name } = req.body;

  db.run(
    "INSERT INTO services VALUES (?, ?)",
    [id, name],
    () => res.json({ id, name })
  );
});

module.exports = router;
