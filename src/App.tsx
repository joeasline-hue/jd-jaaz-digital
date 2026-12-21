
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'

// Dashboard
import Dashboard from './features/dashboard/Dashboard'

// Business Modules
import BusinessResearch from './features/business-research/BusinessResearch'
import AllBusinesses from './features/businesses/AllBusinesses'
import BusinessProfiles from './features/businesses/BusinessProfiles'

// AI & Verification
import AIAnalysis from './features/ai-analysis/AIAnalysis'
import DataVerification from './features/data-verification/DataVerification'

// Automation & History
import Automation from './features/automation/Automation'
import ResearchHistory from './features/research-history/ResearchHistory'

// Reports & Data Sources
import Reports from './features/reports/Reports'
import DataSources from './features/data-sources/DataSources'
// Settings
import Settings from './features/settings/Settings'

function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>

          {/* Dashboard */}
          <Route path="/" element={<Dashboard />} />

          {/* Business Modules */}
          <Route
            path="/business-research"
            element={<BusinessResearch />}
          />

          <Route
            path="/all-businesses"
            element={<AllBusinesses />}
          />

          <Route
            path="/business-profiles"
            element={<BusinessProfiles />}
          />

          {/* AI & Verification */}
          <Route
            path="/ai-analysis"
            element={<AIAnalysis />}
          />

          <Route
            path="/data-verification"
            element={<DataVerification />}
          />

          {/* Automation */}
          <Route
            path="/automation"
            element={<Automation />}
          />

          {/* Research History */}
          <Route
            path="/research-history"
            element={<ResearchHistory />}
          />

          {/* Reports & Exports */}
          <Route
            path="/reports"
            element={<Reports />}
          />

          {/* Data Sources */}
          <Route
            path="/data-sources"
            element={<DataSources />}
          />

          {/* Settings */}
          <Route
            path="/settings"
            element={<Settings />}
          />

        </Routes>
      </AppLayout>
    </BrowserRouter>
  )
}

export default App
