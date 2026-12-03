
import { useParams, useNavigate } from 'react-router-dom'

function ProjectDetails({ projects = [] }) {
    const { projectId } = useParams()
    const navigate = useNavigate()

    const project = projects.find(
        (item) => String(item.id) === projectId
    )

    if (!project) {
        return (
            <section className="projects-panel" style={{ padding: '24px' }}>
                <h2>Project not found</h2>
                <p>This project may have been deleted or does not exist.</p>
                <button
                    className="primary-button"
                    onClick={() => navigate('/projects')}
                >
                    Back to Projects
                </button>
            </section>
        )
    }

    return (
        <div>
            <section className="page-heading">
                <div>
                    <div className="eyebrow">PROJECT WORKSPACE</div>
                    <h1>{project.name}</h1>
                    <p>{project.description}</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => navigate('/projects')}
                >
                    ← All Projects
                </button>
            </section>

            <section className="overview-grid">
                <article className="metric-card">
                    <div className="metric-caption">PROJECT STATUS</div>
                    <div className="metric-value" style={{ fontSize: '20px' }}>
                        {project.status}
                    </div>
                </article>

                <article className="metric-card">
                    <div className="metric-caption">LANGUAGE</div>
                    <div className="metric-value" style={{ fontSize: '20px' }}>
                        {project.language}
                    </div>
                </article>

                <article className="metric-card">
                    <div className="metric-caption">LAST UPDATED</div>
                    <div className="metric-value" style={{ fontSize: '20px' }}>
                        {project.updated}
                    </div>
                </article>
            </section>

            <section className="bottom-grid" style={{ marginTop: '24px' }}>
                <div className="projects-panel" style={{ padding: '24px' }}>
                    <h2>Codebase</h2>
                    <p>Upload your project source code to start understanding it.</p>

                    <button
                        className="primary-button"
                        style={{ marginTop: '20px' }}
                        onClick={() => navigate('/codebases')}
                    >
                        Upload Codebase →
                    </button>
                </div>

                <div className="projects-panel" style={{ padding: '24px' }}>
                    <h2>AI Assistant</h2>
                    <p>Ask questions and explore your project with AI.</p>

                    <button
                        className="primary-button"
                        style={{ marginTop: '20px' }}
                        onClick={() => navigate('/ai-assistant')}
                    >
                        Open AI Assistant →
                    </button>
                </div>
            </section>
        </div>
    )
}

export default ProjectDetails
