
import { Search, Bell, ChevronDown } from 'lucide-react'
import Button from '../common/button/Button'

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-brand">
        <span className="topbar-label">
          Welcome To Jaaz Digital
        </span>

        <span className="topbar-subtitle">
          Intelligence & Research Platform
        </span>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search businesses..."
          />
        </div>

        <Button
          type="button"
          variant="secondary"
          className="icon-button"
          aria-label="Notifications"
        >
          <Bell size={19} />
        </Button>

        <div className="admin-profile">
          <span>Admin</span>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  )
}
