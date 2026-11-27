import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { Loading } from './States.jsx'

// Hanya admin yang boleh membuka halaman ini
export default function ProtectedRoute({ children }) {
  const { user, checking } = useAuth()
  if (checking) return <Loading text="Memeriksa sesi admin…" />
  if (!user) return <Navigate to="/admin" replace />
  return children
}
