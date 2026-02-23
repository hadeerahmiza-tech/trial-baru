import { createContext, useContext, useState, useEffect } from 'react'
import { login as loginService, logout as logoutService, getStoredUser, storeUser, clearUser } from '../services/authService'
import { users } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function login(email, password) {
    setLoading(true)
    setError(null)
    try {
      const u = await loginService(email, password)
      storeUser(u)
      setUser(u)
      return true
    } catch (e) {
      setError(e.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  async function logout() {
    await logoutService()
    clearUser()
    setUser(null)
  }

  // Quick demo login: switch roles
  function switchRole(role) {
    const u = users.find(x => x.role === role) || users[0]
    storeUser(u)
    setUser(u)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
