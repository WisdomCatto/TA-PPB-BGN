export const formatScore = (s) => Number(s).toFixed(1)

export function scoreLabel(s) {
  s = Number(s)
  if (s >= 9) return 'PEAAAK!!!'
  if (s >= 8) return 'Luar biasa'
  if (s >= 7) return 'Bagus'
  if (s >= 5) return 'tergantung selera'
  if (s >= 3) return 'Mengecewakan'
  return 'Refund'
}

export function scoreTone(s) {
  s = Number(s)
  if (s >= 8) return 'high'
  if (s >= 6) return 'mid'
  return 'low'
}

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

export const truncate = (text = '', n = 110) =>
  text.length > n ? text.slice(0, n).trimEnd() + '…' : text

// Perkecil gambar di browser sebelum upload (maks 1280px, JPEG) agar ringan & di bawah batas 4 MB
export async function compressImage(file, maxSize = 1280, quality = 0.82) {
  if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar')
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
  if (!blob) throw new Error('Gagal memproses gambar')
  return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' })
}
