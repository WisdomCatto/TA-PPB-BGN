# BGN : Bukan iGN — PWA Game Reviewer (satu proyek)

```
bgn-bukan-ign/
├── api/index.js      entry serverless untuk Vercel
├── server/           backend Express (models, controllers, routes) — Modul 1
├── src/  public/     frontend React PWA — Modul 4
├── supabase.sql      skema database
└── vercel.json
```

## 1. Supabase
SQL Editor → tempel isi `supabase.sql` → RUN. Lalu salin Project URL dan **service_role key**
(Project Settings → API).

## 2. Development
```bash
npm install
cp .env.example .env      # isi SUPABASE_URL, SUPABASE_KEY, ADMIN_PASSWORD, TOKEN_SECRET
npm run dev               # API :3000 + web http://localhost:5173 (request /api diproxy)
```

## 3. Uji build PWA (service worker)
```bash
npm run build
npm start                 # Express melayani PWA + API di http://localhost:3000
```

## 4. Deploy ke Vercel (satu project)
Push ke GitHub → Vercel *New Project* → preset **Vite** → isi Environment Variables
(`SUPABASE_URL`, `SUPABASE_KEY`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `TOKEN_SECRET`) → Deploy.
Tidak ada `VITE_API_URL` dan tidak perlu mengatur CORS karena frontend dan API satu domain.

## Endpoint API
GET `/api/reviews`, `/api/reviews/:id`, `/api/genres` (publik) ·
POST `/api/auth/login` · POST/PUT/DELETE `/api/reviews` dan POST `/api/upload` (admin, Bearer token)
