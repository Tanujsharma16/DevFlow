
import { useMemo, useRef, useState } from 'react'
import './App.css'

const initialProjects = [
  {
    id: 1,
    name: 'DevFlow Platform',
    description: 'AI-powered codebase understanding',
    language: 'React',
    status: 'In progress',
    updated: 'Today',
    color: 'violet',
  },
  {
    id: 2,
    name: 'Expense Tracker',
    description: 'Personal finance management',
    language: 'MERN',
    status: 'Ready to explore',
    updated: 'Yesterday',
    color: 'blue',
  },
]

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [projects, setProjects] = useState(initialProjects)
  const [search, setSearch] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [selectedFile, setSelectedFile] = useState('')
  const [notice, setNotice] = useState('')
  const fileInput = useRef(null)

  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      project.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [projects, search])

  function createProject(event) {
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

    setProjects((current) => [newProject, ...current])
    setProjectName('')
    setProjectDescription('')
    setShowCreate(false)
    setActivePage('Projects')
    setNotice('Project added to this frontend preview.')
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.name.toLowerCase().endsWith('.zip')) {
      setNotice('Please select a ZIP file.')
      event.target.value = ''
      return
    }

    setSelectedFile(file.name)
    setNotice('ZIP selected. Upload will be connected to the backend later.')
  }

  const pageTitle =
    activePage === 'Overview' ? 'Overview' : activePage

  return (
    <div className="devflow">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">D</div>
          <div>
            <span className="brand-name">devflow</span>
            <span className="brand-caption">ENGINEERING WORKSPACE</span>
          </div>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">T</div>
          <div className="workspace-copy">
            <span>Personal workspace</span>
            <small>Free workspace</small>
          </div>
          <span className="switcher-arrow">⌄</span>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          <button
            className={activePage === 'Overview' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Overview')}
          >
            <span className="nav-icon">⌂</span>
            Overview
          </button>

          <button
            className={activePage === 'Projects' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Projects')}
          >
            <span className="nav-icon">▦</span>
            Projects
            <span className="nav-count">{projects.length}</span>
          </button>

          <button
            className={activePage === 'Codebases' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Codebases')}
          >
            <span className="nav-icon">⌘</span>
            Codebases
          </button>

          <button
            className={activePage === 'AI Assistant' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('AI Assistant')}
          >
            <span className="nav-icon">✳</span>
            AI Assistant
            <span className="nav-badge">AI</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <div>
              <strong>Need a hand?</strong>
              <p>Explore how DevFlow works.</p>
            </div>
          </div>

          <div className="profile">
            <div className="profile-avatar">T</div>
            <div className="profile-copy">
              <strong>Teesha</strong>
              <span>Developer</span>
            </div>
            <button className="profile-menu" aria-label="Profile menu">•••</button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{pageTitle}</strong>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <span>⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects..."
              />
              <kbd>⌘ K</kbd>
            </label>

            <button
              className="icon-button"
              title="Notifications"
              onClick={() => setNotice('No new notifications.')}
            >
              ♧
            </button>
            <div className="top-avatar">T</div>
          </div>
        </header>

        <div className="page-content">
          {notice && (
            <div className="notice">
              <span>{notice}</span>
              <button onClick={() => setNotice('')}>×</button>
            </div>
          )}

          <section className="page-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                YOUR DEVELOPMENT SPACE
              </div>
              <h1>
                {activePage === 'Overview'
                  ? 'Build with context.'
                  : activePage}
              </h1>
              <p>
                {activePage === 'Overview'
                  ? 'Your projects, codebases, and AI tools — all in one place.'
                  : `Manage your ${activePage.toLowerCase()} in one workspace.`}
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setShowCreate(true)}
            >
              <span>＋</span> New project
            </button>
          </section>

          <section className="hero-panel">
            <div className="hero-content">
              <div className="hero-tag">
                <span className="hero-tag-dot" />
                CODEBASE INTELLIGENCE
              </div>
              <h2>Your code has a story.<br />Let's understand it.</h2>
              <p>
                Bring your repository into DevFlow and explore its
                structure, logic, and relationships with AI.
              </p>

              <div className="hero-actions">
                <button
                  className="hero-primary"
                  onClick={() => fileInput.current?.click()}
                >
                  Upload codebase <span>↗</span>
                </button>
                <button
                  className="hero-secondary"
                  onClick={() => setActivePage('AI Assistant')}
                >
                  Explore AI assistant
                </button>
              </div>

              <input
                ref={fileInput}
                type="file"
                accept=".zip"
                hidden
                onChange={handleFileChange}
              />

              {selectedFile && (
                <div className="selected-file">
                  <span>▤</span> {selectedFile}
                </div>
              )}
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="code-window">
                <div className="code-window-top">
                  <span className="window-dot red" />
                  <span className="window-dot yellow" />
                  <span className="window-dot green" />
                  <span className="code-file">project.context</span>
                </div>
                <div className="code-lines">
                  <span><i>01</i> <b>project</b> <em>:</em> DevFlow</span>
                  <span><i>02</i> <b>understanding</b> <em>:</em> enabled</span>
                  <span><i>03</i> <b>source_files</b> <em>:</em> <strong>indexed</strong></span>
                  <span><i>04</i> <b>answers</b> <em>:</em> <strong>grounded</strong></span>
                </div>
                <div className="code-window-footer">
                  <span className="live-dot" /> Ready for your codebase
                </div>
              </div>
              <div className="floating-chip">
                <span>✳</span> Context-aware AI
              </div>
            </div>
          </section>

          <section className="section-heading">
            <div>
              <h2>Workspace overview</h2>
              <p>A quick look at what's happening.</p>
            </div>
            <span className="demo-label">PREVIEW DATA</span>
          </section>

          <section className="overview-grid">
            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-icon purple">▦</span>
                <span className="metric-caption">ALL PROJECTS</span>
              </div>
              <div className="metric-value">{projects.length}</div>
              <div className="metric-bottom">
                <span className="metric-note">In your workspace</span>
                <span className="metric-arrow">↗</span>
              </div>
            </article>

            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-icon blue">⌘</span>
                <span className="metric-caption">CODEBASES</span>
              </div>
              <div className="metric-value">0</div>
              <div className="metric-bottom">
                <span className="metric-note">Awaiting first upload</span>
                <span className="metric-arrow">↗</span>
              </div>
            </article>

            <article className="metric-card">
              <div className="metric-top">
                <span className="metric-icon orange">✳</span>
                <span className="metric-caption">AI QUESTIONS</span>
              </div>
              <div className="metric-value">0</div>
              <div className="metric-bottom">
                <span className="metric-note">Start exploring</span>
                <span className="metric-arrow">↗</span>
              </div>
            </article>
          </section>

          <section className="bottom-grid">
            <div className="projects-panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent projects</h2>
                  <p>Pick up where you left off.</p>
                </div>
                <button
                  className="text-button"
                  onClick={() => setActivePage('Projects')}
                >
                  View all <span>→</span>
                </button>
              </div>

              <div className="project-list">
                {filteredProjects.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">⌕</div>
                    <strong>No projects found</strong>
                    <p>Try another search or create a project.</p>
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
                        <span className="project-language">{project.language}</span>
                        <span className="project-updated">{project.updated}</span>
                      </div>
                      <button
                        className="row-menu"
                        title="Project details"
                        onClick={() => setNotice(`${project.name}: ${project.status}`)}
                      >
                        →
                      </button>
                    </article>
                  ))
                )}
              </div>
            </div>

            <aside className="activity-panel">
              <div className="panel-heading">
                <div>
                  <h2>Getting started</h2>
                  <p>Your first steps in DevFlow.</p>
                </div>
              </div>

              <div className="getting-started">
                <div className="step-item">
                  <div className="step-number complete">✓</div>
                  <div>
                    <strong>Workspace created</strong>
                    <span>Your DevFlow space is ready.</span>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">02</div>
                  <div>
                    <strong>Create a project</strong>
                    <span>Organize your codebase.</span>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">03</div>
                  <div>
                    <strong>Upload your code</strong>
                    <span>Bring your repository into context.</span>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">04</div>
                  <div>
                    <strong>Ask your first question</strong>
                    <span>Explore your code with AI.</span>
                  </div>
                </div>
              </div>

              <button
                className="getting-started-button"
                onClick={() => setShowCreate(true)}
              >
                Get started <span>→</span>
              </button>
            </aside>
          </section>
        </div>
      </main>

      {showCreate && (
        <div className="modal-backdrop" onClick={() => setShowCreate(false)}>
          <form
            className="create-modal"
            onSubmit={createProject}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="modal-eyebrow">NEW WORKSPACE PROJECT</span>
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
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
                placeholder="e.g. Expense Tracker"
                required
              />
            </label>

            <label>
              Description <span className="optional">(optional)</span>
              <textarea
                value={projectDescription}
                onChange={(event) => setProjectDescription(event.target.value)}
                placeholder="What are you building?"
                rows="3"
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
                Create project <span>→</span>
              </button>
            </div>
            <p className="modal-footnote">
              Preview only — projects are not saved to the backend yet.
            </p>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
