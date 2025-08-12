import React, {useState} from 'react'
import { useAuth } from '../context/AuthContext'

export default function AddProject(){
  const { user } = useAuth()
  const [title,setTitle] = useState('')
  const [desc,setDesc] = useState('')

  const submit = e=>{
    e.preventDefault()
    if(!user){ alert('Login dulu') ; return }
    const raw = localStorage.getItem('projects_demo')
    const list = raw ? JSON.parse(raw) : []
    const id = Date.now()
    const status = user.role === 'admin' ? 'approved' : 'pending'
    list.push({ id, title, desc, author: user.displayName || user.email, status, img: '' })
    localStorage.setItem('projects_demo', JSON.stringify(list))
    alert('Project submitted: ' + status)
    setTitle(''); setDesc('')
  }

  return (
    <div className="max-w-xl">
      <h2 className="text-2xl font-semibold text-cyan-200 mb-4">Add Project</h2>
      <form onSubmit={submit} className="space-y-3 bg-gray-800 p-4 rounded">
        <label className="block">
          <span className="text-sm text-gray-300">Title</span>
          <input value={title} onChange={e=>setTitle(e.target.value)} required className="w-full mt-1 p-2 rounded bg-gray-700"/>
        </label>
        <label className="block">
          <span className="text-sm text-gray-300">Description</span>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} required className="w-full mt-1 p-2 rounded bg-gray-700"></textarea>
        </label>
        <button className="px-4 py-2 bg-cyan-600 rounded">Submit</button>
      </form>
    </div>
  )
}
