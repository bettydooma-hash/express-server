const express = require("express");

const app = express();
const PORT = 3000;

// 1. Hello World
app.get("/", (req, res) => {
  res.send("Hello World");
});

// 2. Status endpoint
app.get("/status", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is running"
  });
});

// 3. Device endpoint
app.get("/device/:name", (req, res) => {
  res.json({
    device: req.params.name
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
