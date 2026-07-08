const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// =======================
// Middleware
// =======================

app.use(cors());
app.use(express.json());

// =======================
// MongoDB Connection
// =======================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
  })
  .catch((err) => {
    console.log(err);
  });

// =======================
// Home Route
// =======================

app.get("/", (req, res) => {
  res.send("🏠 Hostel Complaint Management System Backend Running");
});

// =======================
// Routes
// =======================

app.use("/", authRoutes); // /register, /login
app.use("/complaints", complaintRoutes);

// =======================
// Start Server
// =======================

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
