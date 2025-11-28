// routes/companyRoutes.js
import express from "express";
import Company from "../models/Company.js";

const router = express.Router();

/* ------------------- REGISTER COMPANY ------------------- */
router.post("/register", async (req, res) => {
  try {
    const { companyName, wallet, regNumber, sector } = req.body;

    if (!companyName || !wallet) {
      return res.status(400).json({ message: "Company Name and Wallet are required." });
    }

    const existing = await Company.findOne({ wallet });
    if (existing) {
      return res.status(400).json({ message: "Company already registered." });
    }

    const company = await Company.create({
      companyName,
      wallet,
      regNumber,
      sector,
      verified: false
    });

    res.json({
      message: "Company registered successfully. Awaiting verification.",
      company
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

/* ------------------- VERIFY COMPANY ------------------- */
router.post("/verify", async (req, res) => {
  try {
    const { wallet } = req.body;

    const company = await Company.findOne({ wallet });

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    company.verified = true;
    await company.save();

    res.json({
      message: "Company verified successfully.",
      company
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

/* ------------------- CHECK STATUS ------------------- */
router.get("/status/:wallet", async (req, res) => {
  try {
    const company = await Company.findOne({ wallet: req.params.wallet });

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json(company);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;