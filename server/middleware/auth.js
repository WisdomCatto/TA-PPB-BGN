import crypto from "crypto";

// Token sederhana bertanda-tangan HMAC-SHA256 (tanpa library tambahan)
const secret = () => process.env.TOKEN_SECRET || "";
const sign = (body) =>
  crypto.createHmac("sha256", secret()).update(body).digest("base64url");

export function signToken(payload, ttlSeconds = 60 * 60 * 12) {
  const body = Buffer.from(
    JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + ttlSeconds })
  ).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function verifyToken(token) {
  if (!token || !secret()) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = sign(body);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString());
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function safeEqual(a = "", b = "") {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// Middleware: hanya admin yang boleh lewat
export function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const payload = verifyToken(token);
  if (!payload || payload.role !== "admin") {
    return res
      .status(401)
      .json({ error: "Unauthorized: hanya admin yang dapat melakukan aksi ini" });
  }
  req.admin = payload;
  next();
}
