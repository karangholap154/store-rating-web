import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/roleMiddleware.js";
import { addUser, addStore, getDashboardStats } from "../controllers/adminController.js";

const router = express.Router();

router.post("/add-user", verifyToken, requireRole("admin"), addUser);
router.post("/add-store", verifyToken, requireRole("admin"), addStore);
router.get("/dashboard", verifyToken, requireRole("admin"), getDashboardStats);

export default router;
