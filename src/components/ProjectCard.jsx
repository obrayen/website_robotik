import React from 'react'

export default function ProjectCard({project}){
  return (
    <div className="bg-gray-800 p-4 rounded shadow">
      <div className="h-40 bg-gray-700 rounded mb-3 flex items-center justify-center">
        {project.img ? <img src={project.img} alt={project.title} className="object-cover h-full"/> : <span className="text-gray-400">No image</span>}
      </div>
      <h3 className="text-lg font-semibold text-cyan-200">{project.title}</h3>
      <p className="text-gray-300">{project.desc}</p>
      <p className="text-sm text-gray-400 mt-2">By: {project.author}</p>
    </div>
  )
}
