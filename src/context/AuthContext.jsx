import { createContext, useContext, useState } from 'react'
import { mockUsers_auth } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  const login = (username, password) => {
    const found = mockUsers_auth.find(
      (u) => u.username === username && u.password === password
    )
    if (found) {
      const { password: _, ...safeUser } = found
      setUser(safeUser)
      setError('')
      return true
    }
    setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')
    return false
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
