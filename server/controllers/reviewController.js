import { ReviewModel } from "../models/reviewModel.js";

// Validasi & sanitasi body review
function parseBody(body = {}) {
  const errors = [];
  const name = String(body.name ?? "").trim();
  const genre = String(body.genre ?? "").trim();
  const content = String(body.content ?? "").trim();
  const score = Number(body.score);
  const image_url = String(body.image_url ?? "").trim() || null;

  if (!name) errors.push("Nama game wajib diisi");
  if (!genre) errors.push("Genre wajib diisi");
  if (!content) errors.push("Penjelasan review wajib diisi");
  if (!Number.isFinite(score) || score < 1 || score > 10 || (score * 2) % 1 !== 0)
    errors.push("Skor harus antara 1 sampai 10 (kelipatan 0.5)");
  if (image_url && !/^https?:\/\//i.test(image_url))
    errors.push("image_url harus berupa URL http(s)");

  return { errors, data: { name, genre, content, score, image_url } };
}

export const ReviewController = {
  async getAll(req, res) {
    try {
      res.json(await ReviewModel.getAll({ genre: req.query.genre }));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      res.json(await ReviewModel.getById(req.params.id));
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async create(req, res) {
    const { errors, data } = parseBody(req.body);
    if (errors.length) return res.status(400).json({ error: errors.join(". ") });
    try {
      res.status(201).json(await ReviewModel.create(data));
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async update(req, res) {
    const { errors, data } = parseBody(req.body);
    if (errors.length) return res.status(400).json({ error: errors.join(". ") });
    try {
      res.json(await ReviewModel.update(req.params.id, data));
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      res.json(await ReviewModel.remove(req.params.id));
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};
