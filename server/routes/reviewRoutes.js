import express from "express";
import { ReviewController } from "../controllers/reviewController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Publik: siapa pun boleh membaca
router.get("/", ReviewController.getAll);
router.get("/:id", ReviewController.getById);

// Admin saja: tambah / ubah / hapus review
router.post("/", requireAdmin, ReviewController.create);
router.put("/:id", requireAdmin, ReviewController.update);
router.delete("/:id", requireAdmin, ReviewController.remove);

export default router;
