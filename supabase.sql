-- =====================================================
-- BGN : Bukan iGN  |  Jalankan di Supabase > SQL Editor
-- =====================================================

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,                       -- nama game
  genre text not null,                      -- genre game
  image_url text,                           -- gambar game (URL Supabase Storage)
  score numeric(3,1) not null check (score >= 1 and score <= 10),
  content text not null,                    -- penjelasan / isi review
  created_at timestamptz not null default now()
);

-- Aktifkan RLS tanpa policy: anon key tidak bisa menyentuh tabel.
-- API (Express) memakai service_role key sehingga tetap bisa akses.
alter table reviews enable row level security;

-- Bucket publik untuk gambar game
insert into storage.buckets (id, name, public)
values ('game-images', 'game-images', true)
on conflict (id) do nothing;

-- (Opsional) data contoh, hapus tanda komentar jika ingin
-- insert into reviews (name, genre, score, content) values
-- ('Elden Ring', 'Action RPG', 9.5, 'Dunia terbuka yang luas dengan kebebasan eksplorasi luar biasa.'),
-- ('Stardew Valley', 'Simulasi', 9.0, 'Santai, adiktif, dan penuh kehangatan. Cocok untuk melepas penat.'),
-- ('Hollow Knight', 'Metroidvania', 9.0, 'Atmosfer murung, kontrol presisi, dan dunia bawah tanah yang memikat.');
