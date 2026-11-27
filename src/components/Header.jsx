import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { user, logout } = useAuth()
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="brand" aria-label="BGN : Bukan iGN — beranda">
          <img src="/favicon.svg" alt="" className="brand-logo" />
          <span className="brand-text">
            <strong>Bukan iGN</strong>
            <small>Jadi enggak bisa dibayar buat ngasih nilai tinggi</small>
          </span>
        </Link>
        <div className="topbar-right">
          {user ? (
            <>
              <span className="pill">Admin · {user.username}</span>
              <button className="btn btn-text" onClick={logout}>
                Keluar
              </button>
            </>
          ) : (
            <Link className="btn btn-text" to="/admin">
              Masuk Admin
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}