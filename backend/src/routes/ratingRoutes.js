import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { submitOrUpdateRating } from "../controllers/ratingController.js";

const router = express.Router();

router.post("/", verifyToken, submitOrUpdateRating);

export default router;
