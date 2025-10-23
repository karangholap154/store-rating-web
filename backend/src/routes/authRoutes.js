import express from "express";
import { signup, login } from "../controllers/authController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { updatePassword } from "../controllers/authController.js";


const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/update-password", verifyToken, updatePassword);


export default router;
