import express from "express";
import { AuthController } from "../controllers/authController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/login", AuthController.login);
router.get("/me", requireAdmin, AuthController.me);

export default router;
