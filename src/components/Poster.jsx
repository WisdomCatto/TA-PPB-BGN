import { useEffect, useState } from 'react'

// Gambar game dengan fallback (inisial nama) jika belum ada gambar / gagal dimuat
export default function Poster({ src, name = '', className = '' }) {
  const [bad, setBad] = useState(false)
  useEffect(() => setBad(false), [src])

  if (!src || bad) {
    return (
      <div className={`poster poster-fallback ${className}`} role="img" aria-label={`Gambar ${name}`}>
        <span>{name.trim()[0]?.toUpperCase() || '?'}</span>
      </div>
    )
  }
  return (
    <img
      className={`poster ${className}`}
      src={src}
      alt={`Gambar ${name}`}
      loading="lazy"
      onError={() => setBad(true)}
    />
  )
}
