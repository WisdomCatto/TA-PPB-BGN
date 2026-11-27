import { createContext, useContext, useEffect, useState } from 'react'
import { api, clearToken, getToken, setToken } from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(Boolean(getToken()))

  // Validasi token tersimpan saat aplikasi dibuka
  useEffect(() => {
    if (!getToken()) return
    api
      .me()
      .then((r) => setUser(r.user))
      .catch((err) => {
        if (err.status === 401) clearToken()
      })
      .finally(() => setChecking(false))
  }, [])

  async function login(username, password) {
    const res = await api.login(username, password)
    setToken(res.token)
    setUser(res.user)
  }

  function logout() {
    clearToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, checking, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
