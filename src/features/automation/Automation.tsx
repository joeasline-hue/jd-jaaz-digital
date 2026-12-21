
import { useState } from 'react'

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
      name,
      location,
      category,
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
    <div className="automation-page">

      {/* Page Header */}
      <div className="page-heading">
        <div>
          <h2>Automation & Scheduling</h2>
          <p>
            Manage and schedule automated business research.
          </p>
        </div>

        <button
          className="automation-primary-button"
          onClick={() => setShowForm(!showForm)}
          type="button"
        >
          <Plus size={17} />
          Create Schedule
        </button>
      </div>

      {/* Overview */}
      <div className="automation-overview">

        <div className="automation-overview-card">
          <CalendarClock size={22} />
          <div>
            <p>Total Schedules</p>
            <h3>{schedules.length}</h3>
          </div>
        </div>

        <div className="automation-overview-card">
          <Play size={22} />
          <div>
            <p>Active Schedules</p>
            <h3>
              {schedules.filter(
                (item) => item.status === 'Active'
              ).length}
            </h3>
          </div>
        </div>

        <div className="automation-overview-card">
          <Pause size={22} />
          <div>
            <p>Paused Schedules</p>
            <h3>
              {schedules.filter(
                (item) => item.status === 'Paused'
              ).length}
            </h3>
          </div>
        </div>

      </div>

      {/* Create Schedule Form */}
      {showForm && (
        <div className="automation-form-card">

          <h3>Create Research Schedule</h3>

          <div className="automation-form-grid">

            <div className="automation-form-group">
              <label>Schedule Name *</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter schedule name"
              />
            </div>

            <div className="automation-form-group">
              <label>Business Location *</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location"
              />
            </div>

            <div className="automation-form-group">
              <label>Business Category *</label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Enter category"
              />
            </div>

            <div className="automation-form-group">
              <label>Frequency *</label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
              >
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>

            <div className="automation-form-group">
              <label>Maximum Results</label>
              <select
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
            </div>

          </div>

          <div className="automation-form-actions">
            <button
              type="button"
              className="automation-secondary-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="automation-primary-button"
              onClick={handleCreateSchedule}
            >
              <Plus size={16} />
              Save Schedule
            </button>
          </div>

        </div>
      )}

      {/* Schedule List */}
      <div className="automation-schedules-card">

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
              {schedules.map((schedule) => (
                <tr key={schedule.id}>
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
                    <span
                      className={`automation-status ${
                        schedule.status === 'Active'
                          ? 'active'
                          : 'paused'
                      }`}
                    >
                      {schedule.status}
                    </span>
                  </td>

                  <td>
                    <div className="automation-actions">

                      <button
                        type="button"
                        title={
                          schedule.status === 'Active'
                            ? 'Pause schedule'
                            : 'Activate schedule'
                        }
                        onClick={() => toggleStatus(schedule.id)}
                      >
                        {schedule.status === 'Active'
                          ? <Pause size={16} />
                          : <Play size={16} />}
                      </button>

                      <button
                        type="button"
                        title="Delete schedule"
                        onClick={() => deleteSchedule(schedule.id)}
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {schedules.length === 0 && (
                <tr>
                  <td colSpan={7} className="automation-empty">
                    No research schedules available.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </div>

      <p className="automation-note">
        Note: Frontend demo only. Schedules are stored in temporary
        component state. Automatic execution will be implemented
        during backend integration.
      </p>

    </div>
  )
}
