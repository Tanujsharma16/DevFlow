
import { useNavigate } from 'react-router-dom'

function Dashboard({ projects, gatewayStatus }) {
    const navigate = useNavigate()

    return (
        <>
            <section className="page-heading">
                <div>
                    <div className="eyebrow">
                        <span className="eyebrow-dot" />
                        YOUR DEVELOPMENT SPACE
                    </div>
                    <h1>Build with context.</h1>
                    <p>
                        Your projects, codebases, and AI tools — all in one place.
                    </p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => navigate('/projects')}
                >
                    + View projects
                </button>
            </section>

            <section className="hero-panel">
                <div className="hero-content">
                    <div className="hero-tag">CODEBASE INTELLIGENCE</div>
                    <h2>Your code has a story.<br />Let's understand it.</h2>
                    <p>
                        Bring your repository into DevFlow and explore its
                        structure, logic, and relationships.
                    </p>

                    <div className="hero-actions">
                        <button
                            className="hero-primary"
                            onClick={() => navigate('/codebases')}
                        >
                            Upload codebase →
                        </button>

                        <button
                            className="hero-secondary"
                            onClick={() => navigate('/ai-assistant')}
                        >
                            Explore AI assistant
                        </button>
                    </div>
                </div>
            </section>

            <section className="section-heading">
                <div>
                    <h2>Workspace overview</h2>
                    <p>A quick look at your workspace.</p>
                </div>
                <span className="demo-label">PREVIEW DATA</span>
            </section>

            <section className="overview-grid">
                <article className="metric-card">
                    <div className="metric-top">
                        <span className="metric-caption">ALL PROJECTS</span>
                    </div>
                    <div className="metric-value">{projects.length}</div>
                    <div className="metric-note">In your workspace</div>
                </article>

                <article className="metric-card">
                    <div className="metric-top">
                        <span className="metric-caption">API GATEWAY</span>
                    </div>
                    <div className="metric-value">{gatewayStatus}</div>
                    <div className="metric-note">Connection status</div>
                </article>

                <article className="metric-card">
                    <div className="metric-top">
                        <span className="metric-caption">CODEBASES</span>
                    </div>
                    <div className="metric-value">0</div>
                    <div className="metric-note">No uploads yet</div>
                </article>
            </section>

            <section className="bottom-grid">
                <div className="projects-panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Recent projects</h2>
                            <p>Your workspace projects.</p>
                        </div>

                        <button
                            className="text-button"
                            onClick={() => navigate('/projects')}
                        >
                            View all →
                        </button>
                    </div>

                    <div className="project-list">
                        {projects.map((project) => (
                            <article className="project-row" key={project.id}>
                                <div className={`project-symbol ${project.color}`}>
                                    {project.name.charAt(0).toUpperCase()}
                                </div>

                                <div className="project-info">
                                    <strong>{project.name}</strong>
                                    <span>{project.description}</span>
                                </div>

                                <button
                                    className="row-menu"
                                    onClick={() => navigate(`/projects/${project.id}`)}
                                >
                                    →
                                </button>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Dashboard
