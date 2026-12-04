import { useState } from 'react'

interface PortfolioProps {
  onBack: () => void
}

interface Project {
  id: string
  title: string
  description: string
  githubUrl: string
  completedDate: string
}

export default function Portfolio({ onBack }: PortfolioProps) {
  const [projects, setProjects] = useState<Project[]>([])
  const [showForm, setShowForm] = useState(false)
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    githubUrl: ''
  })

  const handleAddProject = () => {
    if (newProject.title && newProject.githubUrl) {
      const project: Project = {
        id: Date.now().toString(),
        ...newProject,
        completedDate: new Date().toISOString().split('T')[0]
      }
      setProjects([...projects, project])
      setNewProject({ title: '', description: '', githubUrl: '' })
      setShowForm(false)
      // In a real app, this would sync with backend
      localStorage.setItem('hwsec-portfolio', JSON.stringify([...projects, project]))
    }
  }

  const handleDeleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id)
    setProjects(updated)
    localStorage.setItem('hwsec-portfolio', JSON.stringify(updated))
  }

  // Load projects from localStorage on mount
  useState(() => {
    const stored = localStorage.getItem('hwsec-portfolio')
    if (stored) {
      setProjects(JSON.parse(stored))
    }
  })

  return (
    <div className="p-4 pb-20 md:pb-4">
      <button
        onClick={onBack}
        className="mb-4 text-blue-400 flex items-center gap-2"
      >
        ← Back to Tracks
      </button>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Portfolio</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
        >
          {showForm ? 'Cancel' : '+ Add Project'}
        </button>
      </div>

      {showForm && (
        <div className="bg-dark-surface rounded-lg p-4 mb-6">
          <h3 className="font-semibold mb-3">Add Project</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Project Title"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              className="w-full bg-dark-bg border border-dark-accent rounded-lg p-3"
            />
            <textarea
              placeholder="Description"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              className="w-full bg-dark-bg border border-dark-accent rounded-lg p-3 h-24"
            />
            <input
              type="url"
              placeholder="GitHub URL"
              value={newProject.githubUrl}
              onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
              className="w-full bg-dark-bg border border-dark-accent rounded-lg p-3"
            />
            <button
              onClick={handleAddProject}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors"
            >
              Save Project
            </button>
          </div>
        </div>
      )}

      {projects.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-dark-muted mb-4">No projects yet</p>
          <p className="text-sm text-dark-muted">
            Add your completed hardware security projects here to build your portfolio.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map(project => (
            <div key={project.id} className="bg-dark-surface rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold">{project.title}</h3>
                <button
                  onClick={() => handleDeleteProject(project.id)}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  Delete
                </button>
              </div>
              <p className="text-sm text-dark-muted mb-3">{project.description}</p>
              <div className="flex justify-between items-center">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 text-sm"
                >
                  View on GitHub →
                </a>
                <span className="text-xs text-dark-muted">{project.completedDate}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
