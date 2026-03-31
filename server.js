console.log("SERVER FILE RUNNING 🚀");
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express(); // ✅ CREATE APP FIRST

app.use(express.json());

// Routes
const userRoutes = require("./routes/userRoutes");
const jobRoutes = require("./routes/jobRoutes.js");
const applicationRoutes = require("./routes/applicationRoutes.js");


app.use("/api/users", userRoutes);
app.use("/api/jobs", (req, res, next) => {
  console.log("🔥 HIT /api/jobs PREFIX");
  next();
}, jobRoutes);
app.use("/api/applications", applicationRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected ✅"))
.catch(err => console.log(err));

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/test", (req, res) => {
  res.send("Test route working");
});