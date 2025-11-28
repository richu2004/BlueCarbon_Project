import express from "express";
import { getMarketplaceItems } from "../controllers/marketplaceController.js";

const router = express.Router();
router.get("/", getMarketplaceItems);

export default router;