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
            <li>Filter per genre &amp; detail genre</li>
            <li>Admin: membuat review</li>
            <li>Dapat di-install &amp; tetap bisa saat offline</li>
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
          <p>Bagus Ariiq Ambiya</p>
          <p>21120124140151</p>
        </section>
      </div>
    </div>
  )
}
export default About
