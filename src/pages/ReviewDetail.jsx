import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAsync } from '../hooks/useAsync.js'
import { useAuth } from '../context/AuthContext.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import Icon from '../components/Icon.jsx'
import Poster from '../components/Poster.jsx'
import ScoreBadge from '../components/ScoreBadge.jsx'
import { ErrorState, Loading } from '../components/States.jsx'
import { formatDate, scoreLabel } from '../utils.js'

// Halaman detail review
function ReviewDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data: r, loading, error, reload } = useAsync(() => api.getReview(id), [id])

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [delError, setDelError] = useState('')

  async function onDelete() {
    setDeleting(true)
    setDelError('')
    try {
      await api.deleteReview(id)
      navigate('/reviews')
    } catch (err) {
      setDelError(err.message)
      setDeleting(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorState error={error} onRetry={reload} />

  return (
    <article className="page">
      <Link to="/reviews" className="back"><Icon name="back" size={20} /> Semua review</Link>

      <div className="detail">
        <Poster src={r.image_url} name={r.name} className="detail-poster" />
        <div className="detail-info">
          <Link to={`/genres/${encodeURIComponent(r.genre)}`} className="chip">{r.genre}</Link>
          <h1 className="display">{r.name}</h1>
          <div className="verdict">
            <ScoreBadge score={r.score} size="lg" />
            <div>
              <strong>{scoreLabel(r.score)}</strong>
              <span className="meta">Skor {Number(r.score).toFixed(1)} dari 10</span>
            </div>
          </div>
          <p className="meta">Diulas pada {formatDate(r.created_at)}</p>
          {user && (
            <div className="actions">
              <Link to={`/admin/edit/${r.id}`} className="btn btn-tonal"><Icon name="edit" size={18} /> Edit</Link>
              <button className="btn btn-danger" onClick={() => { setDelError(''); setConfirmOpen(true) }}>
                <Icon name="delete" size={18} /> Hapus
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="card prose">
        <h2>Ulasan</h2>
        {r.content.split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
      </section>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={(o) => { if (!deleting) setConfirmOpen(o) }}
        title="Hapus review?"
        description={`Review "${r.name}" akan dihapus permanen dan tidak bisa dikembalikan.`}
        error={delError}
        busy={deleting}
        onConfirm={onDelete}
      />
    </article>
  )
}
export default ReviewDetail