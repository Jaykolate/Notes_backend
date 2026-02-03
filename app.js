const express = require("express");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

app.use(express.json());

app.use("/notes", noteRoutes);

app.get("/", (req, res) => {
  res.send("Notes API is running");
});

module.exports = app;
