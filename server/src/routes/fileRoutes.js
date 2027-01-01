import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { auth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import {
  uploadFile,
  listFiles,
  deleteFile,
} from "../controllers/fileController.js";

const router = Router();

router.post("/files", auth, upload.single("file"), asyncHandler(uploadFile));
router.get("/files", auth, asyncHandler(listFiles));
router.delete("/files/:key", auth, asyncHandler(deleteFile));

export default router;
