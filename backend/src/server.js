const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const users = require("./routes/users");
const services = require("./routes/services");
const oncall = require("./routes/oncall");
const incidents = require("./routes/incidents");
const escalation = require("./routes/escalation");

require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/users", users);
app.use("/services", services);
app.use("/oncall", oncall);
app.use("/incidents", incidents);
app.use("/escalation", escalation);

app.listen(3000, () =>
  console.log("Backend running at http://localhost:3000")
);
