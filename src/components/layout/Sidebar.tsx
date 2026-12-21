
import {
  LayoutDashboard,
  Search,
  Building2,
  UserRound,
  BrainCircuit,
  ShieldCheck,
  Workflow,
  History,
  FileSpreadsheet,
  Database,
  Settings,
  Zap,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

const menuItems = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'Business Research',
    path: '/business-research',
    icon: Search,
  },
  {
    label: 'All Businesses',
    path: '/all-businesses',
    icon: Building2,
  },
  {
    label: 'Business Profiles',
    path: '/business-profiles',
    icon: UserRound,
  },
  {
    label: 'AI Research & Analysis',
    path: '/ai-analysis',
    icon: BrainCircuit,
  },
  {
    label: 'Data Verification',
    path: '/data-verification',
    icon: ShieldCheck,
  },
  {
    label: 'Automation & Scheduling',
    path: '/automation',
    icon: Workflow,
  },
  {
    label: 'Research History',
    path: '/research-history',
    icon: History,
  },
  {
    label: 'Reports & Exports',
    path: '/reports',
    icon: FileSpreadsheet,
  },
  {
    label: 'Data Sources',
    path: '/data-sources',
    icon: Database,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">JD</div>

        <div className="sidebar-brand-info">
          <h2>JAAZ DIGITAL</h2>
          <span>INTEL ENGINE V4</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-navigation">
        <div className="sidebar-section-label">
          MAIN MENU
        </div>

        <div className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `sidebar-menu-item ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* Bottom Information */}
      <div className="sidebar-bottom">
        <div className="sidebar-version-card">
          <div className="version-icon">
            <Zap size={16} />
          </div>

          <div>
            <strong>Intel Engine V4</strong>
            <span>Business Intelligence</span>
          </div>
        </div>

        <div className="sidebar-footer">
          <span className="sidebar-status-dot" />
          Frontend Demo Environment
        </div>
      </div>

    </aside>
  )
}

export default Sidebar
