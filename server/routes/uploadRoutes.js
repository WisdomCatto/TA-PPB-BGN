import express from "express";
import { UploadController } from "../controllers/uploadController.js";
import { requireAdmin } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", requireAdmin, upload.single("image"), UploadController.upload);

export default router;
