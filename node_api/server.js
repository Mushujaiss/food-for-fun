const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Placeholder "Auth" routes (simulating Firebase or another service)
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    res.json({ token: "fake-jwt-token-123", user: { email } });
  } else {
    res.status(400).json({ error: "Email and password required" });
  }
});

app.get("/api/users/profile", (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader === "Bearer fake-jwt-token-123") {
    res.json({
      id: "u1",
      name: "Mobile App User",
      email: "mobile@foodforfun.app",
      preferences: ["High Protein", "Spicy"]
    });
  } else {
    res.status(401).json({ error: "Unauthorized" });
  }
});

// A route the mobile app can hit to get a welcome message
app.get("/api/mobile/status", (req, res) => {
  res.json({ status: "online", message: "Node.js Express API is running! 🚀" });
});

app.listen(PORT, () => {
  console.log(`✅ Node.js API Server running on http://localhost:${PORT}`);
});
