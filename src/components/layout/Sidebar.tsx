
import { motion } from 'framer-motion'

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
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Business Research', path: '/business-research', icon: Search },
  { label: 'All Businesses', path: '/all-businesses', icon: Building2 },
  { label: 'Business Profiles', path: '/business-profiles', icon: UserRound },
  { label: 'AI Research & Analysis', path: '/ai-analysis', icon: BrainCircuit },
  { label: 'Data Verification', path: '/data-verification', icon: ShieldCheck },
  { label: 'Automation & Scheduling', path: '/automation', icon: Workflow },
  { label: 'Research History', path: '/research-history', icon: History },
  { label: 'Reports & Exports', path: '/reports', icon: FileSpreadsheet },
  { label: 'Data Sources', path: '/data-sources', icon: Database },
  { label: 'Settings', path: '/settings', icon: Settings },
]

const menuContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.15,
    },
  },
}

const menuItemAnimation = {
  hidden: {
    opacity: 0,
    x: -12,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
      ease: 'easeOut' as const,
    },
  },
}

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <motion.div
        className="sidebar-brand"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <motion.div
          className="sidebar-logo"
          whileHover={{
            scale: 1.08,
            rotate: -4,
          }}
          transition={{ duration: 0.2 }}
        >
          JD
        </motion.div>

        <div className="sidebar-brand-info">
          <h2>JAAZ DIGITAL</h2>
          <span>INTEL ENGINE V4</span>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="sidebar-navigation">
        <motion.div
          className="sidebar-section-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          MAIN MENU
        </motion.div>

        <motion.div
          className="sidebar-menu"
          variants={menuContainer}
          initial="hidden"
          animate="visible"
        >
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.path}
                variants={menuItemAnimation}
              >
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `sidebar-menu-item ${isActive ? 'active' : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          className="sidebar-active-indicator"
                          layoutId="sidebar-active-indicator"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}

                      <motion.span
                        className="sidebar-menu-icon"
                        whileHover={{
                          scale: 1.12,
                          x: 2,
                        }}
                        transition={{ duration: 0.18 }}
                      >
                        <Icon size={18} strokeWidth={1.8} />
                      </motion.span>

                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              </motion.div>
            )
          })}
        </motion.div>
      </nav>

      {/* Bottom Information */}
      <motion.div
        className="sidebar-bottom"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.65 }}
      >
        <motion.div
          className="sidebar-version-card"
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <div className="version-icon">
            <Zap size={16} />
          </div>

          <div>
            <strong>Intel Engine V4</strong>
            <span>Business Intelligence</span>
          </div>
        </motion.div>

        <div className="sidebar-footer">
          <span className="sidebar-status-dot" />
          Frontend Demo Environment
        </div>
      </motion.div>

    </aside>
  )
}

export default Sidebar
