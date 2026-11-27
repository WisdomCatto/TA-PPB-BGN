import { ImageModel } from "../models/imageModel.js";

export const UploadController = {
  async upload(req, res) {
    if (!req.file) return res.status(400).json({ error: "Field 'image' wajib berisi file gambar" });
    try {
      const url = await ImageModel.upload(req.file);
      res.status(201).json({ url });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};
