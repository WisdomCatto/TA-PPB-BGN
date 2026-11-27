import { Link, useParams } from 'react-router-dom'
import { api } from '../api/client.js'
import { useAsync } from '../hooks/useAsync.js'
import Icon from '../components/Icon.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import { Empty, ErrorState, Loading } from '../components/States.jsx'

// Halaman detail genre: semua game pada genre tersebut
function GenreDetail() {
  const { name } = useParams()
  const { data, loading, error, reload } = useAsync(() => api.listReviews(name), [name])
  const reviews = data || []
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + Number(r.score), 0) / reviews.length).toFixed(1)
    : '–'

  return (
    <>
      <Link to="/genres" className="back"><Icon name="back" size={20} /> Semua genre</Link>
      <section className="masthead">
        <h1 className="display">{name}</h1>
        <p className="lede">{reviews.length} game direview · rata-rata skor {avg}</p>
      </section>
      {loading && <Loading />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && reviews.length === 0 && <Empty text="Belum ada review di genre ini." />}
      <ul className="grid">
        {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
      </ul>
    </>
  )
}
export default GenreDetail
