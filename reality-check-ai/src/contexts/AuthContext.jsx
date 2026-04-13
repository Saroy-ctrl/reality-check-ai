import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Initialize auth state
    setLoading(false)
  }, [])

  const signIn = async (email, password) => {
    try {
      setError(null)
      // Auth logic will be implemented here
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const signUp = async (email, password) => {
    try {
      setError(null)
      // Auth logic will be implemented here
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const signOut = async () => {
    try {
      setError(null)
      setUser(null)
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const value = {
    user,
    loading,
    error,
    signIn,
    signUp,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
