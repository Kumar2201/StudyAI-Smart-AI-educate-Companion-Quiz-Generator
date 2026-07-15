import React from 'react'
import { Menu, User, Bell } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import '../../styles/topbar.css'

const Topbar = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext()

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="hamburger-btn" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <h1 className="page-title">StudyAI</h1>
      </div>
      <div className="topbar-right">
        <button className="notification-btn">
          <Bell size={20} />
        </button>
        <div className="user-avatar-top">
          <User size={20} />
        </div>
      </div>
    </header>
  )
}

export default Topbar