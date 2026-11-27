import { signToken, safeEqual } from "../middleware/auth.js";

export const AuthController = {
  login(req, res) {
    const { username, password } = req.body || {};
    const adminUser = process.env.ADMIN_USERNAME;
    const adminPass = process.env.ADMIN_PASSWORD;

    if (!adminUser || !adminPass || !process.env.TOKEN_SECRET) {
      return res.status(500).json({
        error: "Server belum dikonfigurasi (ADMIN_USERNAME, ADMIN_PASSWORD, TOKEN_SECRET)",
      });
    }
    if (!safeEqual(username, adminUser) || !safeEqual(password, adminPass)) {
      return res.status(401).json({ error: "Username atau password salah" });
    }
    const token = signToken({ role: "admin", username: adminUser });
    res.json({ token, user: { username: adminUser, role: "admin" } });
  },

  me(req, res) {
    res.json({ user: { username: req.admin.username, role: "admin" } });
  },
};
