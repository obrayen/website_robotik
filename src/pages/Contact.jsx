import React, {useState} from 'react'

export default function Contact(){
  const [msg,setMsg]=useState('')
  const submit = e=>{
    e.preventDefault()
    const raw = localStorage.getItem('contacts_demo') || '[]'
    const list = JSON.parse(raw)
    list.push({id:Date.now(), message:msg})
    localStorage.setItem('contacts_demo', JSON.stringify(list))
    setMsg('')
    alert('Message saved (demo)')
  }
  return (
    <div className="max-w-lg">
      <h2 className="text-2xl text-cyan-200 mb-4">Contact</h2>
      <form onSubmit={submit} className="bg-gray-800 p-4 rounded">
        <textarea value={msg} onChange={e=>setMsg(e.target.value)} required className="w-full p-2 rounded bg-gray-700"></textarea>
        <button className="mt-2 px-4 py-2 bg-cyan-600 rounded">Send</button>
      </form>
    </div>
  )
}
