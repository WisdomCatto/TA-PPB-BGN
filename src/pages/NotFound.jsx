import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="page narrow">
      <h1 className="display">404 — Halaman tidak ditemukan.</h1>
      <p className="lede">Mungkin tautannya salah atau halaman sudah dihapus.</p>
      <Link to="/" className="btn btn-filled">Kembali ke beranda</Link>
    </div>
  )
}
export default NotFound
