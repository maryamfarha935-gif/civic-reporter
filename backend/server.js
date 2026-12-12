import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware: runs on every request before your routes
app.use(cors());
app.use(express.json());

// A route: when someone visits "/", send this reply
app.get("/", (req, res) => {
  res.send("Civic Reporter API is running");
});

// Another route: sends data as JSON
app.get("/api/test", (req, res) => {
  res.json({ message: "Hello from the server", status: "ok" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});