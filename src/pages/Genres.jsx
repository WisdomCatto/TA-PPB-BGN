import { Link } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAsync } from '../hooks/useAsync.js'
import Poster from '../components/Poster.jsx'
import ScoreBadge from '../components/ScoreBadge.jsx'
import { Empty, ErrorState, Loading } from '../components/States.jsx'

// Halaman utama #2: daftar genre (klik item -> /genres/:name)
function Genres() {
  const { data, loading, error, reload } = useAsync(() => api.listGenres(), [])
  const genres = data || []

  return (
    <>
      <section className="masthead">
        <h1 className="display">Jelajahi per genre.</h1>
        <p className="lede">Dari RPG sampai simulasi — lihat rata-rata skor dan game apa saja di tiap genre.</p>
      </section>
      <section>
        <div className="list-head">
          <h2>Daftar genre</h2>
          <span className="count">{genres.length} genre</span>
        </div>
        {loading && <Loading />}
        {error && <ErrorState error={error} onRetry={reload} />}
        {!loading && !error && genres.length === 0 && <Empty text="Belum ada genre." />}
        <ul className="grid grid-wide">
          {genres.map((g) => (
            <li key={g.genre}>
              <Link to={`/genres/${encodeURIComponent(g.genre)}`} className="card genre-card">
                <Poster src={g.cover} name={g.genre} className="genre-thumb" />
                <div className="genre-info">
                  <h3>{g.genre}</h3>
                  <span className="meta">{g.count} review</span>
                </div>
                <ScoreBadge score={g.avg_score} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
export default Genres
