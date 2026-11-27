import express from "express";
import { GenreController } from "../controllers/genreController.js";

const router = express.Router();

router.get("/", GenreController.getAll);

export default router;
