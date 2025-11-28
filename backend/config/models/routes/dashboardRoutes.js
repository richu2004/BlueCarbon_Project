const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");
const Project = require("../models/Project");

// KPIS
router.get("/kpis", async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();
    const totalCredits = await Project.aggregate([
      { $group: { _id: null, credits: { $sum: "$creditsAvailable" } } },
    ]);

    const totalRevenue = await Transaction.aggregate([
      { $group: { _id: null, revenue: { $sum: "$amount" } } },
    ]);

    res.json({
      totalProjects,
      totalCredits: totalCredits[0]?.credits || 0,
      totalRevenue: totalRevenue[0]?.revenue || 0,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to load KPIs" });
  }
});

// Credits Chart
router.get("/credits-chart", async (req, res) => {
  res.json({
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    dataset: [100, 150, 180, 200, 260],
  });
});

// Revenue Chart
router.get("/revenue-chart", async (req, res) => {
  res.json({
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    values: [1000, 1400, 1800, 2500, 3200],
  });
});

module.exports = router;