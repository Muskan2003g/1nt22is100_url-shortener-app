
const express = require("express");
const cors = require("cors");
const logger = require("./middleware/logger");
const urlRoutes = require("./routes/urlRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/api", urlRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
