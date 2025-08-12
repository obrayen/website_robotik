// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()
export function useAuth(){ return useContext(AuthContext) }

export function AuthProvider({children}) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // On start, load current session
  useEffect(() => {
    const raw = localStorage.getItem('currentUser')
    if (raw) setUser(JSON.parse(raw))
  },[])

  // Helper: read/write users array
  const readUsers = () => JSON.parse(localStorage.getItem('users') || '[]')
  const writeUsers = (arr) => localStorage.setItem('users', JSON.stringify(arr))

  const register = async ({email, password, displayName, adminCode})=>{
    setLoading(true)
    // basic validation
    if(!email || !password) throw new Error('Email and password required')
    // check existing
    const users = readUsers()
    if(users.find(u => u.email.toLowerCase() === email.toLowerCase())){
      setLoading(false)
      throw new Error('Email already registered')
    }
    const role = adminCode === 'ADMIN-ROBOT-2025' ? 'admin' : 'user'
    const newUser = { id: Date.now(), email, password, displayName, role }
    users.push(newUser)
    writeUsers(users)

    // create session
    localStorage.setItem('currentUser', JSON.stringify({ email, displayName, role }))
    setUser({ email, displayName, role })
    setLoading(false)
    return { email, displayName, role }
  }

  const login = async ({email,password})=>{
    setLoading(true)
    const users = readUsers()
    const found = users.find(u => u.email.toLowerCase() === (email||'').toLowerCase() )
    if(!found) {
      setLoading(false)
      throw new Error('User not found')
    }
    if(found.password !== password) {
      setLoading(false)
      throw new Error('Wrong password')
    }
    const session = { email: found.email, displayName: found.displayName, role: found.role }
    localStorage.setItem('currentUser', JSON.stringify(session))
    setUser(session)
    setLoading(false)
    return session
  }

  const logout = async ()=>{
    setUser(null)
    localStorage.removeItem('currentUser')
  }

  const value = { user, loading, register, login, logout }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
