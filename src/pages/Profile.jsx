import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from "react-router-dom";

<Link
  to="/upgrade-admin"
  className="mt-4 inline-block bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600"
>
  Upgrade ke Admin
</Link>

export default function Profile(){
  const { user } = useAuth()
  const projects = JSON.parse(localStorage.getItem('projects_demo') || '[]').filter(p=>p.author === (user.displayName || user.email))
  return (
    <div>
      <h2 className="text-2xl font-semibold text-cyan-200">Profile</h2>
      <div className="bg-gray-800 p-4 rounded mt-3">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>
      <h3 className="mt-6 text-cyan-200">My Projects</h3>
      <div className="space-y-3 mt-2">
        {projects.length===0 && <p className="text-gray-400">No projects yet.</p>}
        {projects.map(p=>(
          <div key={p.id} className="bg-gray-800 p-3 rounded">
            <h4 className="font-semibold">{p.title}</h4>
            <p className="text-sm text-gray-400">Status: {p.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
