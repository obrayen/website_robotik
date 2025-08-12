import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Nav from './components/Nav'
import Home from './pages/Home'
import Projects from './pages/Projects'
import AddProject from './pages/AddProject'
import Profile from './pages/Profile'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import UpgradeToAdmin from "./pages/UpgradeToAdmin";
import { Toaster } from "react-hot-toast";

// di dalam return App.jsx
<>
  <Toaster position="top-center" />
  <Routes>
    {/* route lain */}
    <Route path="/upgrade-admin" element={<UpgradeToAdmin />} />
  </Routes>
</>


function Protected({children, adminOnly=false}){
  const { user } = useAuth()
  if(!user) return <Navigate to="/login" />
  if(adminOnly && user.role !== 'admin') return <div className="p-4">Access denied</div>
  return children
}

export default function App(){
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-900 text-gray-100">
        <Nav />
        <main className="max-w-5xl mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/add" element={<Protected><AddProject /></Protected>} />
            <Route path="/profile" element={<Protected><Profile /></Protected>} />
            <Route path="/admin" element={<Protected adminOnly={true}><AdminDashboard /></Protected>} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}
