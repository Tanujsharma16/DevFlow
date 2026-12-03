
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useLocation,
} from 'react-router-dom'

import API from './api'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Codebases from './pages/Codebases'
import AIAssistant from './pages/AIAssistant'
import AnalysisReports from './pages/AnalysisReports'
import Settings from './pages/Settings'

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

function Workspace() {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('devflow_projects')
      return saved ? JSON.parse(saved) : initialProjects
    } catch {
      return initialProjects
    }
  })

  // Load the user's display name from browser storage
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('devflow_user_name') || 'Developer'
  })

  const [gatewayStatus, setGatewayStatus] = useState('Checking...')
  const location = useLocation()

  // Save the user's display name
  function handleSaveProfile(newName) {
    const cleanName = newName.trim()

    if (!cleanName) return

    setUserName(cleanName)
    localStorage.setItem('devflow_user_name', cleanName)
  }

  useEffect(() => {
    fetch(API.health)
      .then((response) => {
        if (!response.ok) throw new Error('Gateway unavailable')
        return response.json()
      })
      .then(() => setGatewayStatus('Connected'))
      .catch(() => setGatewayStatus('Disconnected'))
  }, [])

  useEffect(() => {
    localStorage.setItem('devflow_projects', JSON.stringify(projects))
  }, [projects])

  function handleCreateProject(newProject) {
    setProjects((current) => [newProject, ...current])
  }

  const pageNames = {
    '/dashboard': 'Overview',
    '/projects': 'Projects',
    '/codebases': 'Codebases',
    '/ai-assistant': 'AI Assistant',
    '/reports': 'Analysis Reports',
    '/settings': 'Settings',
  }

  const pageTitle = location.pathname.startsWith('/projects/')
    ? 'Project Details'
    : pageNames[location.pathname] || 'Overview'

  const navigation = [
    { label: 'Overview', path: '/dashboard', icon: '⌂' },
    { label: 'Projects', path: '/projects', icon: '▦' },
    { label: 'Codebases', path: '/codebases', icon: '⌘' },
    { label: 'AI Assistant', path: '/ai-assistant', icon: '✳' },
    { label: 'Analysis Reports', path: '/reports', icon: '▤' },
    { label: 'Settings', path: '/settings', icon: '⚙' },
  ]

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
          <div className="workspace-avatar">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="workspace-copy">
            <span>Personal workspace</span>
            <small>Free workspace</small>
          </div>
          <span className="switcher-arrow">⌄</span>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-item active' : 'nav-item'
              }
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}

              {item.label === 'Projects' && (
                <span className="nav-count">{projects.length}</span>
              )}

              {item.label === 'AI Assistant' && (
                <span className="nav-badge">AI</span>
              )}
            </NavLink>
          ))}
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
            <div className="profile-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>

            <div className="profile-copy">
              <strong>{userName}</strong>
              <span>Developer</span>
            </div>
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
            <span className="gateway-indicator">
              {gatewayStatus}
            </span>

            <div className="top-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="page-content">
          <Routes>
            <Route
              path="/dashboard"
              element={
                <Dashboard
                  projects={projects}
                  gatewayStatus={gatewayStatus}
                />
              }
            />

            <Route
              path="/projects"
              element={
                <Projects
                  projects={projects}
                  onCreateProject={handleCreateProject}
                />
              }
            />

            <Route
              path="/projects/:projectId"
              element={<ProjectDetails projects={projects} />}
            />

            <Route path="/codebases" element={<Codebases />} />

            <Route path="/ai-assistant" element={<AIAssistant />} />

            <Route path="/reports" element={<AnalysisReports />} />

            <Route
              path="/settings"
              element={
                <Settings
                  userName={userName}
                  onSaveProfile={handleSaveProfile}
                />
              }
            />

            <Route
              path="*"
              element={<Navigate to="/dashboard" replace />}
            />
          </Routes>
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Workspace />
    </BrowserRouter>
  )
}

export default App
