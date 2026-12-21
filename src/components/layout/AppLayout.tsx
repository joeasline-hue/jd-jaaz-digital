
import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

interface AppLayoutProps {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-layout">
        <Topbar />
        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  )
}
