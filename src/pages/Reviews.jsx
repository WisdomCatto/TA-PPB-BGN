import { useMemo, useState } from 'react'
import { api } from '../api/client.js'
import { useAsync } from '../hooks/useAsync.js'
import ReviewCard from '../components/ReviewCard.jsx'
import { Empty, ErrorState, Loading } from '../components/States.jsx'

// Halaman utama #1: daftar review (klik item -> /reviews/:id)
function Reviews() {
  const { data, loading, error, reload } = useAsync(() => api.listReviews(), [])
  const [q, setQ] = useState('')
  const [genre, setGenre] = useState('')
  const [sort, setSort] = useState('latest')

  const reviews = data || []
  const genres = useMemo(
    () => [...new Set(reviews.map((r) => r.genre.trim()))].sort((a, b) => a.localeCompare(b)),
    [reviews],
  )
  const shown = useMemo(() => {
    let list = reviews.filter(
      (r) =>
        r.name.toLowerCase().includes(q.toLowerCase()) &&
        (!genre || r.genre.trim().toLowerCase() === genre.toLowerCase()),
    )
    if (sort === 'score') list = [...list].sort((a, b) => b.score - a.score)
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [reviews, q, genre, sort])

  return (
    <>
      <section className="masthead">
        <h1 className="display">Semua review, satu tempat.</h1>
        <p className="lede">Cari berdasarkan nama, filter genre, atau klik untuk melihat review lengkap.</p>
      </section>

      <div className="toolbar">
        <input type="search" placeholder="Cari nama game…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari game" />
        <select value={genre} onChange={(e) => setGenre(e.target.value)} aria-label="Filter genre">
          <option value="">Semua genre</option>
          {genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Urutkan">
          <option value="latest">Terbaru</option>
          <option value="score">Skor tertinggi</option>
          <option value="name">Nama A–Z</option>
        </select>
      </div>

      <section>
        <div className="list-head">
          <h2>Daftar review</h2>
          <span className="count">{shown.length} game</span>
        </div>
        {loading && <Loading />}
        {error && <ErrorState error={error} onRetry={reload} />}
        {!loading && !error && shown.length === 0 && <Empty text="Tidak ada review yang cocok." />}
        <ul className="grid">
          {shown.map((r) => <ReviewCard key={r.id} review={r} />)}
        </ul>
      </section>
    </>
  )
}
export default Reviews
