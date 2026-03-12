import { createContext, useContext, useState, useCallback } from 'react'
import type { ReactNode } from 'react'

interface User {
  username: string
  displayName: string
  role: string
}

interface AuthContextValue {
  user: User | null
  login: (username: string, password: string) => boolean
  logout: () => void
  isAuthenticated: boolean
}

const MOCK_CREDENTIALS = {
  username: 'gowri.ganesh',
  password: 'demo123',
  displayName: 'Gowri Ganesh',
  role: 'Employee',
}

const SESSION_KEY = 'karmadhara_session'

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(loadSession)

  const login = useCallback((username: string, password: string): boolean => {
    if (
      username === MOCK_CREDENTIALS.username &&
      password === MOCK_CREDENTIALS.password
    ) {
      const sessionUser: User = {
        username: MOCK_CREDENTIALS.username,
        displayName: MOCK_CREDENTIALS.displayName,
        role: MOCK_CREDENTIALS.role,
      }
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
      setUser(sessionUser)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: user !== null }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
