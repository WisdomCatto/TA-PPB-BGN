import { formatScore, scoreTone } from '../utils.js'

export default function ScoreBadge({ score, size = 'md' }) {
  return (
    <span className={`score score-${scoreTone(score)} score-${size}`} title={`Skor ${score}/10`}>
      {formatScore(score)}
    </span>
  )
}
