const express = require("express");
const router = require("express").Router();
const Job = require("../models/Job");

console.log("Job routes loaded ✅");

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Job route working ✅");
});

// CREATE JOB
router.post("/create", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.json({ message: "Job posted successfully", job });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL JOBS
router.get("/all", async (req, res) => {
  console.log("GET /all hit");

  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
console.log("Exporting jobRoutes:", typeof router);
module.exports = router;