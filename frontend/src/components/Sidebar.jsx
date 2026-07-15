import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Home, Upload, FileText, Layers, GraduationCap, Calendar, LayoutDashboard, ChevronLeft, ChevronRight } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import '../../styles/sidebar.css'

const Sidebar = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext()
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/upload', icon: Upload, label: 'Upload' },
    { path: '/summary', icon: FileText, label: 'Summary' },
    { path: '/flashcards', icon: Layers, label: 'Flashcards' },
    { path: '/quiz', icon: GraduationCap, label: 'Quiz' },
    { path: '/schedule', icon: Calendar, label: 'Schedule' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  ]

  return (
    <nav className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">🧠</div>
          {sidebarOpen && <span className="logo-text">StudyAI</span>}
        </div>
        <button className="toggle-btn" onClick={toggleSidebar}>
          {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>
      <div className="sidebar-nav">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <NavLink key={item.path} to={item.path} className={`nav-item ${isActive ? 'active' : ''}`}>
              <item.icon size={22} className="nav-icon" />
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}

export default Sidebar