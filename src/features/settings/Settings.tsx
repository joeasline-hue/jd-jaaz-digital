
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
}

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
    <motion.div
      className="settings-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Header */}
      <motion.div
        className="settings-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div>
          <h1>Settings</h1>
          <p>Manage your application preferences and configurations.</p>
        </div>

        <motion.div
          whileHover={{ rotate: 30, scale: 1.1 }}
          transition={{ duration: 0.2 }}
        >
          <Settings2 size={25} />
        </motion.div>
      </motion.div>

      {/* Appearance */}
      <motion.section
        className="settings-card"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1 }}
        whileHover={{ y: -3 }}
      >
        <div className="settings-section-title">
          <motion.div whileHover={{ rotate: -8, scale: 1.1 }}>
            <Palette size={20} />
          </motion.div>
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
      </motion.section>

      {/* Notifications */}
      <motion.section
        className="settings-card"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
        whileHover={{ y: -3 }}
      >
        <div className="settings-section-title">
          <motion.div whileHover={{ rotate: 10, scale: 1.1 }}>
            <Bell size={20} />
          </motion.div>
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
      </motion.section>

      {/* Research Preferences */}
      <motion.section
        className="settings-card"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.3 }}
        whileHover={{ y: -3 }}
      >
        <div className="settings-section-title">
          <motion.div whileHover={{ scale: 1.12 }}>
            <Database size={20} />
          </motion.div>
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
      </motion.section>

      {/* Data & Privacy */}
      <motion.section
        className="settings-card"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
        whileHover={{ y: -3 }}
      >
        <div className="settings-section-title">
          <motion.div whileHover={{ scale: 1.12 }}>
            <ShieldCheck size={20} />
          </motion.div>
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
      </motion.section>

      {/* Actions */}
      <motion.div
        className="settings-actions"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <AnimatePresence mode="wait">
          {saved && (
            <motion.span
              className="settings-success"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              Settings saved in this demo.
            </motion.span>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          className="settings-reset-button"
          onClick={handleReset}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <RotateCcw size={16} />
          Reset
        </motion.button>

        <motion.button
          type="button"
          className="settings-save-button"
          onClick={handleSave}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <Save size={16} />
          Save Changes
        </motion.button>
      </motion.div>

      <motion.p
        className="settings-disclaimer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Settings are currently managed in frontend demo state.
        Permanent storage will be implemented during backend development.
      </motion.p>

    </motion.div>
  )
}
