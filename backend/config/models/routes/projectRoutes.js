import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";
import { createProject, getProjects } from "../controllers/projectController.js";


router.post("/", auth, upload.single("image"), createProject);
router.get("/", getProjects);

export default router;
const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// GET all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// ADD new project
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.json({ success: true, project });
  } catch (err) {
    res.status(500).json({ error: "Failed to create project" });
  }
});

// BUY credits
router.post("/buy/:id", async (req, res) => {
  try {
    const { quantity } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) return res.status(404).json({ error: "Project not found" });
    if (project.credits < quantity)
      return res.status(400).json({ error: "Not enough credits" });

    project.credits -= quantity;
    await project.save();

    res.json({
      success: true,
      message: "Purchase successful",
      remainingCredits: project.credits
    });

  } catch (err) {
    res.status(500).json({ error: "Purchase failed" });
  }
});

module.exports = router;