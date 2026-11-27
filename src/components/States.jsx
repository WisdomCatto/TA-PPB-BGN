export function Loading({ text = 'Memuat data…' }) {
  return (
    <div className="state" role="status">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  )
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <p>{error?.message || 'Terjadi kesalahan.'}</p>
      {onRetry && (
        <button className="btn btn-tonal" onClick={onRetry}>
          Coba lagi
        </button>
      )}
    </div>
  )
}

export function Empty({ text = 'Belum ada data.' }) {
  return (
    <div className="state">
      <p>{text}</p>
    </div>
  )
}
