import React, {useEffect, useState} from 'react'
import { useAuth } from '../context/AuthContext'

export default function AdminDashboard(){
  const { user } = useAuth()
  const [requests, setRequests] = useState([])

  useEffect(()=>{
    const all = JSON.parse(localStorage.getItem('projects_demo') || '[]')
    setRequests(all.filter(p=>p.status==='pending'))
  },[])

  const approve = (id)=>{
    const all = JSON.parse(localStorage.getItem('projects_demo') || '[]')
    const updated = all.map(p=> p.id===id ? {...p, status:'approved'} : p)
    localStorage.setItem('projects_demo', JSON.stringify(updated))
    setRequests(updated.filter(p=>p.status==='pending'))
  }

  const remove = (id)=>{
    const all = JSON.parse(localStorage.getItem('projects_demo') || '[]').filter(p=>p.id!==id)
    localStorage.setItem('projects_demo', JSON.stringify(all))
    setRequests(all.filter(p=>p.status==='pending'))
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-cyan-200">Admin Dashboard</h2>
      <p className="text-gray-400">Signed in as: {user.email}</p>
      <div className="mt-4 space-y-3">
        {requests.length===0 && <p className="text-gray-400">No pending requests.</p>}
        {requests.map(r=>(
          <div key={r.id} className="bg-gray-800 p-3 rounded flex justify-between items-center">
            <div>
              <h4 className="font-semibold">{r.title}</h4>
              <p className="text-gray-400 text-sm">By: {r.author}</p>
            </div>
            <div className="space-x-2">
              <button onClick={()=>approve(r.id)} className="px-3 py-1 bg-cyan-600 rounded">Approve</button>
              <button onClick={()=>remove(r.id)} className="px-3 py-1 bg-red-600 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
