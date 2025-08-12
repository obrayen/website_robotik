import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const { login } = useAuth()
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('')
  const nav = useNavigate()

  const submit = async e=>{
    e.preventDefault()
    try {
      await login({email,password})
      nav('/projects')
    } catch(err){
      alert(err.message)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl text-cyan-200 mb-4">Login</h2>
      <form onSubmit={submit} className="bg-gray-800 p-4 rounded space-y-3">
        <input required type="email" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 rounded bg-gray-700" />
        <input required type="password" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 rounded bg-gray-700" />
        <button className="px-4 py-2 bg-cyan-600 rounded">Login</button>
      </form>
    </div>
  )
}
