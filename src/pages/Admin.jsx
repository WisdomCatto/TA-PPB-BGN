import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAsync } from '../hooks/useAsync.js'
import { useAuth } from '../context/AuthContext.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import Icon from '../components/Icon.jsx'
import Poster from '../components/Poster.jsx'
import ScoreBadge from '../components/ScoreBadge.jsx'
import { Empty, ErrorState, Loading } from '../components/States.jsx'

function LoginForm() {
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await login(username, password)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page narrow">
      <section className="masthead">
        <h1 className="display">Area admin.</h1>
        <p className="lede">Hanya admin yang dapat menambah, mengubah, dan menghapus review.</p>
      </section>
      <form className="card form" onSubmit={onSubmit}>
        <label>Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
        </label>
        <label>Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-filled" disabled={busy}>{busy ? 'Masuk…' : 'Masuk'}</button>
      </form>
    </div>
  )
}

function Dashboard() {
  const { user, logout } = useAuth()
  const { data, loading, error, reload } = useAsync(() => api.listReviews(), [])
  const reviews = data || []

  const [target, setTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [delError, setDelError] = useState('')

  function askDelete(r) {
    setDelError('')
    setTarget(r)
  }

  async function confirmDelete() {
    setDeleting(true)
    setDelError('')
    try {
      await api.deleteReview(target.id)
      setTarget(null)
      reload()
    } catch (err) {
      setDelError(err.message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <section className="masthead">
        <h1 className="display">Dashboard admin.</h1>
        <p className="lede">Masuk sebagai <strong>{user.username}</strong>. Kelola seluruh review di sini.</p>
        <div className="actions">
          <Link to="/admin/new" className="btn btn-filled"><Icon name="add" size={18} /> Tambah review</Link>
          <button className="btn btn-tonal" onClick={logout}>Keluar</button>
        </div>
      </section>

      <section>
        <div className="list-head">
          <h2>Semua review</h2>
          <span className="count">{reviews.length} game</span>
        </div>
        {loading && <Loading />}
        {error && <ErrorState error={error} onRetry={reload} />}
        {!loading && !error && reviews.length === 0 && <Empty text="Belum ada review. Klik “Tambah review”." />}
        <ul className="admin-list">
          {reviews.map((r) => (
            <li key={r.id} className="card admin-row">
              <Poster src={r.image_url} name={r.name} className="rank-thumb" />
              <Link to={`/reviews/${r.id}`} className="rank-info">
                <strong>{r.name}</strong>
                <span className="meta">{r.genre}</span>
              </Link>
              <ScoreBadge score={r.score} />
              <Link to={`/admin/edit/${r.id}`} className="btn btn-tonal" aria-label={`Edit ${r.name}`}><Icon name="edit" size={18} /></Link>
              <button className="btn btn-danger" onClick={() => askDelete(r)} aria-label={`Hapus ${r.name}`}><Icon name="delete" size={18} /></button>
            </li>
          ))}
        </ul>
      </section>

      <ConfirmDialog
        open={Boolean(target)}
        onOpenChange={(o) => { if (!o && !deleting) setTarget(null) }}
        title="Hapus review?"
        description={target ? `Review "${target.name}" akan dihapus permanen dan tidak bisa dikembalikan.` : ''}
        error={delError}
        busy={deleting}
        onConfirm={confirmDelete}
      />
    </>
  )
}

function Admin() {
  const { user, checking } = useAuth()
  if (checking) return <Loading text="Memeriksa sesi admin…" />
  return user ? <Dashboard /> : <LoginForm />
}
export default Admin