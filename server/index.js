import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import genreRoutes from "./routes/genreRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ---------- API ----------
app.use("/api/auth", authRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "Endpoint tidak ditemukan" }));

// ---------- PWA (hasil `npm run build`) ----------
// Di Vercel, file statis dilayani Vercel sendiri; blok ini untuk `npm start` / hosting biasa.
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
if (!process.env.VERCEL && fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get("/{*splat}", (req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.use((err, req, res, next) => {
  if (err?.code === "LIMIT_FILE_SIZE")
    return res.status(413).json({ error: "Ukuran gambar maksimal 4 MB" });
  console.error(err);
  res.status(err.status || 400).json({ error: err.message || "Terjadi kesalahan" });
});

const port = process.env.PORT || 3000;
if (!process.env.VERCEL) {
  app.listen(port, () => console.log(`BGN berjalan di http://localhost:${port}`));
}

export default app;
