
import { useLocation } from 'react-router-dom'
import { Search, Bell, ChevronDown } from 'lucide-react'

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/business-research': 'Business Research',
  '/all-businesses': 'All Businesses',
  '/business-profiles': 'Business Profiles',
  '/ai-analysis': 'AI Research & Analysis',
  '/data-verification': 'Data Verification',
  '/automation': 'Automation & Scheduling',
  '/research-history': 'Research History',
  '/reports': 'Reports & Exports',
  '/data-sources': 'Data Sources',
  '/settings': 'Settings',
}

export default function Topbar() {
  const location = useLocation()
  const currentTitle = pageTitles[location.pathname] || 'Intel Engine V4'

  return (
    <header className="topbar">
      <div>
        <h2>{currentTitle}</h2>
        <p>Welcome to Jaaz Digital Solutions</p>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={16} />
          <input placeholder="Search businesses..." />
        </div>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="admin-profile">
          <span>Admin</span>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  )
}
