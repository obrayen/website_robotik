import React, { useEffect, useState } from 'react'
import ProjectCard from '../components/ProjectCard'

export default function Projects(){
  const [projects, setProjects] = useState([])

  useEffect(()=>{
    const raw = localStorage.getItem('projects_demo')
    if(raw) setProjects(JSON.parse(raw))
    else {
      const seed = [
        {id:1, title:'Line Follower v1', desc:'IR sensors line follower', author:'admin', status:'approved', img:''}
      ]
      localStorage.setItem('projects_demo', JSON.stringify(seed))
      setProjects(seed)
    }
  },[])

  return (
    <div>
      <h2 className="text-2xl font-semibold text-cyan-200 mb-4">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.filter(p=>p.status==='approved').map(p=>(
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  )
}
