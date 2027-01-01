import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { loginLimiter } from "../middleware/rateLimiters.js";
import { register, login } from "../controllers/authController.js";

const router = Router();

router.post("/register", asyncHandler(register));
router.post("/login", loginLimiter, asyncHandler(login));

export default router;
