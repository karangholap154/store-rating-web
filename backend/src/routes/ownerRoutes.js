import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import { getOwnerDashboard } from "../controllers/ownerController.js";

const router = express.Router();

router.get("/dashboard", verifyToken, requireRole("owner"), getOwnerDashboard);

export default router;
