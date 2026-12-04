import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/client.js'
import Icon from '../components/Icon.jsx'
import ScoreBadge from '../components/ScoreBadge.jsx'
import { Loading } from '../components/States.jsx'
import { compressImage, scoreLabel } from '../utils.js'
import UiSelect from '../components/Select.jsx'

// Pilihan genre (ubah di sini jika ingin menambah/mengurangi)
export const GENRES = [
  'Action',
  'Management simulation',
  'RPG',
  'MMORPG',
  'Sandbox',
  'Gacha',
  'Cardbuilding',
  'Strategy',
  'Survival',
  'Online',
]

// Form admin: 1) gambar  2) profil (nama, genre)  3) skor 1-10  4) penjelasan
function ReviewForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', genre: '', score: 7, content: '', image_url: '' })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(editing)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!editing) return
    api
      .getReview(id)
      .then((r) => {
        setForm({ name: r.name, genre: r.genre, score: Number(r.score), content: r.content, image_url: r.image_url || '' })
        setPreview(r.image_url || '')
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id, editing])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function pickFile(f) {
    if (!f) return
    try {
      const small = await compressImage(f)
      setFile(small)
      setPreview(URL.createObjectURL(small))
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  function removeImage() {
    setFile(null)
    setPreview('')
    setForm((f) => ({ ...f, image_url: '' }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.name.trim() || !form.genre.trim() || !form.content.trim()) {
      return setError('Nama game, genre, dan penjelasan wajib diisi.')
    }
    setSaving(true)
    try {
      let image_url = form.image_url
      if (file) image_url = (await api.uploadImage(file)).url
      const payload = {
        name: form.name.trim(),
        genre: form.genre.trim(),
        score: Number(form.score),
        content: form.content.trim(),
        image_url,
      }
      const saved = editing ? await api.updateReview(id, payload) : await api.createReview(payload)
      navigate(`/reviews/${saved.id}`)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  if (loading) return <Loading />

  // Review lama dengan genre di luar daftar tetap bisa tampil saat diedit
  const options = form.genre && !GENRES.includes(form.genre) ? [form.genre, ...GENRES] : GENRES

  return (
    <div className="page narrow">
      <Link to="/admin" className="back"><Icon name="back" size={20} /> Dashboard</Link>
      <section className="masthead">
        <h1 className="display">{editing ? 'Edit review.' : 'Tulis review baru.'}</h1>
      </section>

      <form className="card form" onSubmit={onSubmit}>
        <fieldset>
          <legend>1. Gambar game</legend>
          <label
            className="dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files?.[0]) }}
          >
            {preview ? (
              <img src={preview} alt="Pratinjau gambar game" />
            ) : (
              <span><Icon name="upload" size={32} /><br />Klik atau seret gambar ke sini</span>
            )}
            <input type="file" accept="image/*" onChange={(e) => pickFile(e.target.files?.[0])} hidden />
          </label>
          {preview && <button type="button" className="btn btn-text" onClick={removeImage}>Hapus gambar</button>}
        </fieldset>

        <fieldset>
          <legend>2. Profil game</legend>
          <label>Nama game
            <input value={form.name} onChange={set('name')} placeholder="nama nama nama" required />
          </label>
          <label>Genre
            <UiSelect
              ariaLabel="Genre"
              value={form.genre}
              onChange={(v) => setForm((f) => ({ ...f, genre: v }))}
              placeholder="Pilih genre…"
              options={options.map((g) => ({ value: g, label: g }))}
            />
          </label>
        </fieldset>

        <fieldset>
          <legend>3. Rating score (1–10)</legend>
          <div className="score-input">
            <ScoreBadge score={form.score} size="lg" />
            <div className="score-range">
              <input type="range" min="1" max="10" step="0.5" value={form.score} onChange={set('score')} aria-label="Skor" />
              <span className="meta">{scoreLabel(form.score)}</span>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>4. Penjelasan</legend>
          <label>Ulasan
            <textarea rows="8" value={form.content} onChange={set('content')} placeholder="Ceritakan kelebihan, kekurangan, dan kesan keseluruhan…" required />
          </label>
        </fieldset>

        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="actions">
          <button className="btn btn-filled" disabled={saving}>{saving ? 'Menyimpan…' : editing ? 'Simpan perubahan' : 'Terbitkan review'}</button>
          <Link to="/admin" className="btn btn-tonal">Batal</Link>
        </div>
      </form>
    </div>
  )
}
export default ReviewForm