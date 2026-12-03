
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Projects({ projects = [], onCreateProject }) {
    const navigate = useNavigate()

    const [search, setSearch] = useState('')
    const [showCreate, setShowCreate] = useState(false)
    const [projectName, setProjectName] = useState('')
    const [projectDescription, setProjectDescription] = useState('')

    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase())
    )

    function handleSubmit(event) {
        event.preventDefault()

        if (!projectName.trim()) return

        const newProject = {
            id: Date.now(),
            name: projectName.trim(),
            description: projectDescription.trim() || 'New software project',
            language: 'Not specified',
            status: 'Created locally',
            updated: 'Just now',
            color: 'green',
        }

        onCreateProject(newProject)

        setProjectName('')
        setProjectDescription('')
        setShowCreate(false)
    }

    return (
        <div>
            <section className="page-heading">
                <div>
                    <div className="eyebrow">YOUR WORKSPACE</div>
                    <h1>Projects</h1>
                    <p>Manage and organize your software projects.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowCreate(true)}
                >
                    + New Project
                </button>
            </section>

            <section className="projects-panel">
                <div className="panel-heading">
                    <div>
                        <h2>All Projects</h2>
                        <p>{projects.length} projects in your workspace</p>
                    </div>

                    <input
                        className="project-search"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div className="project-list">
                    {filteredProjects.length === 0 ? (
                        <div className="empty-state">
                            <strong>No projects found</strong>
                            <p>Try another search or create a new project.</p>
                        </div>
                    ) : (
                        filteredProjects.map((project) => (
                            <article className="project-row" key={project.id}>
                                <div className={`project-symbol ${project.color}`}>
                                    {project.name.charAt(0).toUpperCase()}
                                </div>

                                <div className="project-info">
                                    <strong>{project.name}</strong>
                                    <span>{project.description}</span>
                                </div>

                                <div className="project-meta">
                                    <span className="project-language">
                                        {project.language}
                                    </span>
                                    <span className="project-updated">
                                        {project.updated}
                                    </span>
                                </div>

                                <button
                                    className="row-menu"
                                    title="Open project"
                                    onClick={() => navigate(`/projects/${project.id}`)}
                                >
                                    →
                                </button>
                            </article>
                        ))
                    )}
                </div>
            </section>

            {showCreate && (
                <div
                    className="modal-backdrop"
                    onClick={() => setShowCreate(false)}
                >
                    <form
                        className="create-modal"
                        onSubmit={handleSubmit}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="modal-heading">
                            <div>
                                <span className="modal-eyebrow">NEW PROJECT</span>
                                <h2>Create a project</h2>
                            </div>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={() => setShowCreate(false)}
                            >
                                ×
                            </button>
                        </div>

                        <label>
                            Project name
                            <input
                                autoFocus
                                required
                                value={projectName}
                                onChange={(event) => setProjectName(event.target.value)}
                                placeholder="e.g. Expense Tracker"
                            />
                        </label>

                        <label>
                            Description
                            <textarea
                                rows="3"
                                value={projectDescription}
                                onChange={(event) =>
                                    setProjectDescription(event.target.value)
                                }
                                placeholder="What are you building?"
                            />
                        </label>

                        <div className="modal-actions">
                            <button
                                type="button"
                                className="cancel-button"
                                onClick={() => setShowCreate(false)}
                            >
                                Cancel
                            </button>

                            <button type="submit" className="primary-button">
                                Create Project
                            </button>
                        </div>

                        <p className="modal-footnote">
                            Projects are currently saved in this browser.
                        </p>
                    </form>
                </div>
            )}
        </div>
    )
}

export default Projects
