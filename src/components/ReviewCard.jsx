import { Link } from 'react-router-dom'
import Poster from './Poster.jsx'
import ScoreBadge from './ScoreBadge.jsx'
import { formatDate, truncate } from '../utils.js'

export default function ReviewCard({ review }) {
  return (
    <li>
      <Link to={`/reviews/${review.id}`} className="card review-card">
        <div className="card-media">
          <Poster src={review.image_url} name={review.name} />
          <div className="card-score">
            <ScoreBadge score={review.score} />
          </div>
        </div>
        <div className="card-body">
          <span className="chip">{review.genre}</span>
          <h3>{review.name}</h3>
          <p className="excerpt">{truncate(review.content)}</p>
          <span className="meta">{formatDate(review.created_at)}</span>
        </div>
      </Link>
    </li>
  )
}
