
import { useState } from 'react'
import {
  Settings2,
  Palette,
  Bell,
  Database,
  ShieldCheck,
  Save,
  RotateCcw,
} from 'lucide-react'

import './settings.css'

export default function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [researchNotifications, setResearchNotifications] = useState(true)
  const [verificationNotifications, setVerificationNotifications] = useState(false)
  const [maxResults, setMaxResults] = useState('10')
  const [frequency, setFrequency] = useState('Daily')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
  }

  const handleReset = () => {
    setEmailNotifications(true)
    setResearchNotifications(true)
    setVerificationNotifications(false)
    setMaxResults('10')
    setFrequency('Daily')
    setSaved(false)
  }

  return (
    <div className="settings-page">

      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your application preferences and configurations.</p>
        </div>
        <Settings2 size={25} />
      </div>

      {/* Appearance */}
      <section className="settings-card">
        <div className="settings-section-title">
          <Palette size={20} />
          <div>
            <h2>Appearance</h2>
            <p>Manage application theme and visual preferences.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <strong>Application Theme</strong>
            <p>Current application design theme.</p>
          </div>
          <span className="settings-value">Dark Premium</span>
        </div>

        <div className="settings-option">
          <div>
            <strong>Design System</strong>
            <p>Centralized colors, typography and components.</p>
          </div>
          <span className="settings-value">Active</span>
        </div>
      </section>

      {/* Notifications */}
      <section className="settings-card">
        <div className="settings-section-title">
          <Bell size={20} />
          <div>
            <h2>Notifications</h2>
            <p>Control application notification preferences.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <strong>Email Notifications</strong>
            <p>Receive important updates through email.</p>
          </div>
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={(e) => {
              setEmailNotifications(e.target.checked)
              setSaved(false)
            }}
          />
        </div>

        <div className="settings-option">
          <div>
            <strong>Research Notifications</strong>
            <p>Get updates about research activities.</p>
          </div>
          <input
            type="checkbox"
            checked={researchNotifications}
            onChange={(e) => {
              setResearchNotifications(e.target.checked)
              setSaved(false)
            }}
          />
        </div>

        <div className="settings-option">
          <div>
            <strong>Verification Notifications</strong>
            <p>Get updates when records need verification.</p>
          </div>
          <input
            type="checkbox"
            checked={verificationNotifications}
            onChange={(e) => {
              setVerificationNotifications(e.target.checked)
              setSaved(false)
            }}
          />
        </div>
      </section>

      {/* Research Preferences */}
      <section className="settings-card">
        <div className="settings-section-title">
          <Database size={20} />
          <div>
            <h2>Research Preferences</h2>
            <p>Configure default business research options.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <strong>Default Maximum Results</strong>
            <p>Default number of businesses per research request.</p>
          </div>

          <select
            value={maxResults}
            onChange={(e) => {
              setMaxResults(e.target.value)
              setSaved(false)
            }}
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
        </div>

        <div className="settings-option">
          <div>
            <strong>Default Research Frequency</strong>
            <p>Preferred frequency for scheduled research.</p>
          </div>

          <select
            value={frequency}
            onChange={(e) => {
              setFrequency(e.target.value)
              setSaved(false)
            }}
          >
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>
      </section>

      {/* Data & Privacy */}
      <section className="settings-card">
        <div className="settings-section-title">
          <ShieldCheck size={20} />
          <div>
            <h2>Data & Privacy</h2>
            <p>Information about business data management.</p>
          </div>
        </div>

        <div className="settings-option">
          <div>
            <strong>Source Verification</strong>
            <p>Track source URLs and verification status.</p>
          </div>
          <span className="settings-value">Enabled</span>
        </div>

        <div className="settings-option">
          <div>
            <strong>Missing Data Handling</strong>
            <p>Unavailable information should be marked clearly.</p>
          </div>
          <span className="settings-value">Not Available</span>
        </div>
      </section>

      {/* Actions */}
      <div className="settings-actions">
        {saved && (
          <span className="settings-success">
            Settings saved in this demo.
          </span>
        )}

        <button
          className="settings-reset-button"
          onClick={handleReset}
        >
          <RotateCcw size={16} />
          Reset
        </button>

        <button
          className="settings-save-button"
          onClick={handleSave}
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>

      <p className="settings-disclaimer">
        Settings are currently managed in frontend demo state.
        Permanent storage will be implemented during backend development.
      </p>

    </div>
  )
}
