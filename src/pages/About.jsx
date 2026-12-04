import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const ENDPOINTS = [
  ['GET', '/api/reviews', 'Daftar review (opsional ?genre=)', 'Publik'],
  ['GET', '/api/reviews/:id', 'Detail review', 'Publik'],
  ['GET', '/api/genres', 'Ringkasan genre', 'Publik'],
  ['POST', '/api/auth/login', 'Login admin', 'Publik'],
  ['POST', '/api/reviews', 'Tambah review', 'Admin'],
  ['PUT', '/api/reviews/:id', 'Ubah review', 'Admin'],
  ['DELETE', '/api/reviews/:id', 'Hapus review', 'Admin'],
  ['POST', '/api/upload', 'Upload gambar game', 'Admin'],
]

// Halaman Profile / About aplikasi
function About() {
  const { user } = useAuth()
  return (
    <div className="page">
      <section className="masthead">
        <h1 className="display">Tentang BGN.</h1>
        <p className="lede">
          <strong>BGN : Bukan iGN</strong> adalah Progressive Web App untuk membaca review game
          dengan skor 1–10. Review hanya dapat ditulis oleh admin; pengunjung bebas membaca.
        </p>
      </section>

      <div className="two-col">
        <section className="card prose">
          <h2>Fitur</h2>
          <ul>
            <li>Daftar review &amp; detail review</li>
            <li>Jelajah per genre &amp; detail genre</li>
            <li>Admin: gambar, profil game, skor, penjelasan</li>
            <li>Dapat di-install &amp; tetap terbuka saat offline</li>
          </ul>
        </section>
        <section className="card prose">
          <h2>Teknologi</h2>
          <ul>
            <li>React + Vite + React Router</li>
            <li>vite-plugin-pwa (Service Worker &amp; Manifest)</li>
            <li>Node.js + Express (REST API)</li>
            <li>Supabase (PostgreSQL &amp; Storage)</li>
          </ul>
        </section>
        <section className="card prose">
          <h2>Pengembang</h2>
          <p>Praktikum Pemrograman Perangkat Bergerak — Kelompok xx</p>
          <p className="meta">Ganti dengan nama &amp; NIM anggota kelompok Anda.</p>
        </section>
      </div>

              <div className="actions">
          <Link to="/admin" className="btn btn-tonal">
            {user ? 'Buka dashboard admin' : 'Masuk Admin'}
          </Link>
        </div>
    </div>
  )
}
export default About