require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const PORT = process.env.PORT;

app.use(express.json());

// Adding customer middleware to log client request
app.use((req, res, next) => {
  console.log(
    `Client request log: Method - ${req.method}, URL - ${req.url}, Date - ${new Date()}`,
  );
  next();
});

app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

app.get("/info", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Missing field" });
  }

  res.status(200).send(`Hello, ${name}!`);
});

app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  res.send(`User ${id} profile`);
});

// Handle 404 Error
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

app.listen(PORT, () => {
  console.log(`Runner server on port ${PORT} `);
});
