const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

const db = new sqlite3.Database("oncall.db");

const schema = fs.readFileSync(path.join(__dirname, "schema.sql")).toString();

db.exec(schema, (err) => {
  if (err) console.log("DB already initialized");
  else console.log("Database initialized");
});

module.exports = db;
