import { createContext, useContext, useState } from 'react'
import { api } from '../services/api'
import { decodeToken } from '../services/jwt'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function login(email, password) {
    setLoading(true)
    setError(null)
    try {
      // O backend retorna apenas { token }, então extraímos id/email do próprio token
      const data = await api.login(email, password)
      const payload = decodeToken(data.token) || {}
      const loggedUser = { id: payload.id, email: payload.email || email }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(loggedUser))
      setUser(loggedUser)
      return true
    } catch (err) {
      setError(err.message || 'Não foi possível entrar')
      return false
    } finally {
      setLoading(false)
    }
  }

  async function register(email, password, name) {
    setLoading(true)
    setError(null)
    try {
      await api.register(email, password, name)
      return true
    } catch (err) {
      setError(err.message || 'Não foi possível criar a conta')
      return false
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
