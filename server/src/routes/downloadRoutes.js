import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { downloadLimiter } from "../middleware/rateLimiters.js";
import { downloadFile } from "../controllers/downloadController.js";

const router = Router();

// Public route: anyone with the share link can request the download;
// the optional link password is checked in the controller.
router.post("/download/:key", downloadLimiter, asyncHandler(downloadFile));

export default router;
