import { ReviewModel } from "../models/reviewModel.js";

// Ringkasan genre (jumlah review, rata-rata skor, cover) dihitung dari tabel reviews
export const GenreController = {
  async getAll(req, res) {
    try {
      const reviews = await ReviewModel.getAll();
      const map = new Map();
      for (const r of reviews) {
        const key = r.genre.trim().toLowerCase();
        const g = map.get(key) || { genre: r.genre.trim(), count: 0, total: 0, cover: null, best: -1 };
        g.count += 1;
        g.total += Number(r.score);
        if (r.image_url && Number(r.score) > g.best) {
          g.cover = r.image_url;
          g.best = Number(r.score);
        }
        map.set(key, g);
      }
      const result = [...map.values()]
        .map(({ genre, count, total, cover }) => ({
          genre,
          count,
          avg_score: Math.round((total / count) * 10) / 10,
          cover,
        }))
        .sort((a, b) => a.genre.localeCompare(b.genre));
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
