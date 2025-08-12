import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Nav(){
  const { user, logout } = useAuth()
  return (
    <nav className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-3">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold text-cyan-400">RoboticsDocs</Link>
          <Link to="/projects" className="text-sm text-gray-300">Projects</Link>
          <Link to="/add" className="text-sm text-gray-300">Add Project</Link>
          <Link to="/about" className="text-sm text-gray-300">About</Link>
          <Link to="/contact" className="text-sm text-gray-300">Contact</Link>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-300">Hi, {user.displayName || user.email} ({user.role})</span>
              <Link to="/profile" className="text-sm text-gray-300">Profile</Link>
              {user.role === 'admin' && <Link to="/admin" className="text-sm text-cyan-200">Admin</Link>}
              <button onClick={logout} className="px-3 py-1 bg-cyan-600 rounded text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 bg-cyan-600 rounded text-sm">Login</Link>
              <Link to="/register" className="px-3 py-1 border border-cyan-600 rounded text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
