// Klien untuk API BGN (Express + Supabase, Modul 1)
// Satu origin dengan server (dev: lewat proxy Vite), jadi BASE kosong
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const TOKEN_KEY = 'bgn_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

async function request(path, { method = 'GET', body, form, auth = false } = {}) {
  const headers = {}
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }
  let payload
  if (form) {
    payload = form
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  let res
  try {
    res = await fetch(`${BASE}${path}`, { method, headers, body: payload })
  } catch {
    const err = new Error('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.')
    err.network = true
    throw err
  }
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(data?.error || `Permintaan gagal (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}

export const api = {
  // publik
  listReviews: (genre) =>
    request(genre ? `/api/reviews?genre=${encodeURIComponent(genre)}` : '/api/reviews'),
  getReview: (id) => request(`/api/reviews/${id}`),
  listGenres: () => request('/api/genres'),
  // auth
  login: (username, password) =>
    request('/api/auth/login', { method: 'POST', body: { username, password } }),
  me: () => request('/api/auth/me', { auth: true }),
  // admin
  createReview: (body) => request('/api/reviews', { method: 'POST', body, auth: true }),
  updateReview: (id, body) => request(`/api/reviews/${id}`, { method: 'PUT', body, auth: true }),
  deleteReview: (id) => request(`/api/reviews/${id}`, { method: 'DELETE', auth: true }),
  uploadImage: (file) => {
    const form = new FormData()
    form.append('image', file)
    return request('/api/upload', { method: 'POST', form, auth: true })
  },
}
