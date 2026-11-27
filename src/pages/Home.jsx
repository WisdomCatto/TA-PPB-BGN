import { Link } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAsync } from '../hooks/useAsync.js'
import ReviewCard from '../components/ReviewCard.jsx'
import Poster from '../components/Poster.jsx'
import ScoreBadge from '../components/ScoreBadge.jsx'
import { Empty, ErrorState, Loading } from '../components/States.jsx'

function Home() {
  const { data, loading, error, reload } = useAsync(() => api.listReviews(), [])
  const reviews = data || []
  const latest = reviews.slice(0, 4)
  const top = [...reviews].sort((a, b) => b.score - a.score).slice(0, 5)
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + Number(r.score), 0) / reviews.length).toFixed(1)
    : '–'
  const genreCount = new Set(reviews.map((r) => r.genre.trim().toLowerCase())).size

  return (
    <>
      <section className="hero">
        <p className="eyebrow">BGN : Bukan iGN</p>
        <h1 className="display">Review game. Jujur. Tidak bisa dibayar kayak IGN.</h1>
        <p className="lede">
          Skor 1 sampai 10, profil singkat, dan penjelasan apa adanya untuk setiap game yang
          saya mainkan setidaknya 10+ jam.
        </p>
        <div className="actions">
          <Link to="/reviews" className="btn btn-filled">Lihat semua review</Link>
          <Link to="/genres" className="btn btn-outline-light">Jelajahi genre</Link>
        </div>
      </section>

      {loading && <Loading />}
      {error && <ErrorState error={error} onRetry={reload} />}

      {!loading && !error && (
        <>
          <section className="stats">
            <div className="card stat"><strong>{reviews.length}</strong><span>Game direview</span></div>
            <div className="card stat"><strong>{avg}</strong><span>Rata-rata skor</span></div>
            <div className="card stat"><strong>{genreCount}</strong><span>Genre</span></div>
          </section>

          {reviews.length === 0 ? (
            <Empty text="Belum ada review. Admin dapat menambahkannya dari menu Admin." />
          ) : (
            <>
              <section>
                <div className="list-head">
                  <h2>Review terbaru</h2>
                  <Link to="/reviews" className="count">Lihat semua →</Link>
                </div>
                <ul className="grid">
                  {latest.map((r) => <ReviewCard key={r.id} review={r} />)}
                </ul>
              </section>

              <section>
                <div className="list-head">
                  <h2>Skor tertinggi</h2>
                  <span className="count">Top {top.length}</span>
                </div>
                <ol className="rank">
                  {top.map((r, i) => (
                    <li key={r.id}>
                      <Link to={`/reviews/${r.id}`} className="card rank-row">
                        <span className="rank-no">{i + 1}</span>
                        <Poster src={r.image_url} name={r.name} className="rank-thumb" />
                        <span className="rank-info">
                          <strong>{r.name}</strong>
                          <span className="meta">{r.genre}</span>
                        </span>
                        <ScoreBadge score={r.score} />
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          )}
        </>
      )}
    </>
  )
}
export default Home
