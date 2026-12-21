
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import {
  CalendarClock,
  Plus,
  MapPin,
  Building2,
  Clock,
  Play,
  Pause,
  Trash2,
} from 'lucide-react'

import './automation.css'

interface ResearchSchedule {
  id: number
  name: string
  location: string
  category: string
  frequency: string
  nextRun: string
  status: 'Active' | 'Paused'
}

const initialSchedules: ResearchSchedule[] = [
  {
    id: 1,
    name: 'Chennai Digital Agencies',
    location: 'Chennai',
    category: 'Digital Marketing',
    frequency: 'Daily',
    nextRun: '20 Dec 2026',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Trichy IT Companies',
    location: 'Tiruchirappalli',
    category: 'IT Services',
    frequency: 'Weekly',
    nextRun: '22 Dec 2026',
    status: 'Paused',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
}

export default function Automation() {
  const [schedules, setSchedules] = useState(initialSchedules)
  const [showForm, setShowForm] = useState(false)

  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState('')
  const [frequency, setFrequency] = useState('Daily')
  const [limit, setLimit] = useState('10')

  const handleCreateSchedule = () => {
    if (
      !name.trim() ||
      !location.trim() ||
      !category.trim()
    ) {
      alert('Please fill in all required fields.')
      return
    }

    const newSchedule: ResearchSchedule = {
      id: Date.now(),
      name: name.trim(),
      location: location.trim(),
      category: category.trim(),
      frequency,
      nextRun: 'Pending',
      status: 'Active',
    }

    setSchedules((previous) => [
      ...previous,
      newSchedule,
    ])

    setName('')
    setLocation('')
    setCategory('')
    setFrequency('Daily')
    setLimit('10')
    setShowForm(false)
  }

  const toggleStatus = (id: number) => {
    setSchedules((previous) =>
      previous.map((schedule) =>
        schedule.id === id
          ? {
              ...schedule,
              status:
                schedule.status === 'Active'
                  ? 'Paused'
                  : 'Active',
            }
          : schedule
      )
    )
  }

  const deleteSchedule = (id: number) => {
    setSchedules((previous) =>
      previous.filter((schedule) => schedule.id !== id)
    )
  }

  return (
    <motion.div
      className="automation-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Page Header */}
      <motion.div
        className="page-heading"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div>
          <h2>Automation & Scheduling</h2>
          <p>
            Manage and schedule automated business research.
          </p>
        </div>

        <motion.button
          className="automation-primary-button"
          onClick={() => setShowForm(!showForm)}
          type="button"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <Plus size={17} />
          Create Schedule
        </motion.button>
      </motion.div>

      {/* Overview */}
      <motion.div
        className="automation-overview"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >

        <motion.div
          className="automation-overview-card"
          variants={itemVariants}
          whileHover={{ y: -5 }}
        >
          <CalendarClock size={22} />
          <div>
            <p>Total Schedules</p>
            <h3>{schedules.length}</h3>
          </div>
        </motion.div>

        <motion.div
          className="automation-overview-card"
          variants={itemVariants}
          whileHover={{ y: -5 }}
        >
          <Play size={22} />
          <div>
            <p>Active Schedules</p>
            <h3>
              {schedules.filter(
                (item) => item.status === 'Active'
              ).length}
            </h3>
          </div>
        </motion.div>

        <motion.div
          className="automation-overview-card"
          variants={itemVariants}
          whileHover={{ y: -5 }}
        >
          <Pause size={22} />
          <div>
            <p>Paused Schedules</p>
            <h3>
              {schedules.filter(
                (item) => item.status === 'Paused'
              ).length}
            </h3>
          </div>
        </motion.div>

      </motion.div>

      {/* Create Schedule Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            className="automation-form-card"
            initial={{ opacity: 0, height: 0, y: -12 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >

            <h3>Create Research Schedule</h3>

            <motion.div
              className="automation-form-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >

              <motion.div className="automation-form-group" variants={itemVariants}>
                <label>Schedule Name *</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter schedule name"
                />
              </motion.div>

              <motion.div className="automation-form-group" variants={itemVariants}>
                <label>Business Location *</label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location"
                />
              </motion.div>

              <motion.div className="automation-form-group" variants={itemVariants}>
                <label>Business Category *</label>
                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Enter category"
                />
              </motion.div>

              <motion.div className="automation-form-group" variants={itemVariants}>
                <label>Frequency *</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </motion.div>

              <motion.div className="automation-form-group" variants={itemVariants}>
                <label>Maximum Results</label>
                <select
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                >
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                </select>
              </motion.div>

            </motion.div>

            <div className="automation-form-actions">
              <motion.button
                type="button"
                className="automation-secondary-button"
                onClick={() => setShowForm(false)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
              >
                Cancel
              </motion.button>

              <motion.button
                type="button"
                className="automation-primary-button"
                onClick={handleCreateSchedule}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <Plus size={16} />
                Save Schedule
              </motion.button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Schedule List */}
      <motion.div
        className="automation-schedules-card"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >

        <div className="automation-section-heading">
          <div>
            <h3>Research Schedules</h3>
            <p>Manage your scheduled research activities.</p>
          </div>
        </div>

        <div className="automation-table-wrapper">
          <table className="automation-table">

            <thead>
              <tr>
                <th>Schedule Name</th>
                <th>Location</th>
                <th>Category</th>
                <th>Frequency</th>
                <th>Next Run</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              <AnimatePresence mode="popLayout">
                {schedules.map((schedule) => (
                  <motion.tr
                    key={schedule.id}
                    layout
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <td>{schedule.name}</td>

                    <td>
                      <MapPin size={14} />
                      {schedule.location}
                    </td>

                    <td>
                      <Building2 size={14} />
                      {schedule.category}
                    </td>

                    <td>
                      <Clock size={14} />
                      {schedule.frequency}
                    </td>

                    <td>{schedule.nextRun}</td>

                    <td>
                      <motion.span
                        className={`automation-status ${
                          schedule.status === 'Active'
                            ? 'active'
                            : 'paused'
                        }`}
                        whileHover={{ scale: 1.06 }}
                      >
                        {schedule.status}
                      </motion.span>
                    </td>

                    <td>
                      <div className="automation-actions">

                        <motion.button
                          type="button"
                          title={
                            schedule.status === 'Active'
                              ? 'Pause schedule'
                              : 'Activate schedule'
                          }
                          onClick={() => toggleStatus(schedule.id)}
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {schedule.status === 'Active'
                            ? <Pause size={16} />
                            : <Play size={16} />}
                        </motion.button>

                        <motion.button
                          type="button"
                          title="Delete schedule"
                          onClick={() => deleteSchedule(schedule.id)}
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 size={16} />
                        </motion.button>

                      </div>
                    </td>
                  </motion.tr>
                ))}

                {schedules.length === 0 && (
                  <motion.tr
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan={7} className="automation-empty">
                      No research schedules available.
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

      </motion.div>

      {/* Demo Notice */}
      <motion.p
        className="automation-note"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Note: Frontend demo only. Schedules are stored in temporary
        component state. Automatic execution will be implemented
        during backend integration.
      </motion.p>

    </motion.div>
  )
}
