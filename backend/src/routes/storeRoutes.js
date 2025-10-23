import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { getAllStores, getStoreById } from "../controllers/storeController.js";

const router = express.Router();

router.get("/", verifyToken, getAllStores);
router.get("/:id", verifyToken, getStoreById);

export default router;
