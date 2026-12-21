
import { motion } from 'framer-motion'

import {
  History,
  MapPin,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react'

import './research-history.css'

const researchHistory = [
  {
    id: 1,
    name: 'Chennai Digital Agencies',
    location: 'Chennai',
    category: 'Digital Marketing',
    date: '18 Dec 2026',
    results: 25,
    status: 'Completed',
  },
  {
    id: 2,
    name: 'Trichy IT Companies',
    location: 'Tiruchirappalli',
    category: 'IT Services',
    date: '17 Dec 2026',
    results: 10,
    status: 'Pending',
  },
  {
    id: 3,
    name: 'Coimbatore Web Agencies',
    location: 'Coimbatore',
    category: 'Web Development',
    date: '16 Dec 2026',
    results: 50,
    status: 'Failed',
  },
]

const stats = [
  {
    title: 'Total Research',
    value: researchHistory.length,
    icon: History,
  },
  {
    title: 'Completed',
    value: researchHistory.filter(
      (item) => item.status === 'Completed'
    ).length,
    icon: CheckCircle2,
  },
  {
    title: 'Pending',
    value: researchHistory.filter(
      (item) => item.status === 'Pending'
    ).length,
    icon: Clock,
  },
  {
    title: 'Failed',
    value: researchHistory.filter(
      (item) => item.status === 'Failed'
    ).length,
    icon: XCircle,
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

export default function ResearchHistory() {
  return (
    <motion.div
      className="history-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Page Header */}
      <motion.div
        className="history-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div>
          <h1>Research History</h1>
          <p>
            View and track your previous business research activities.
          </p>
        </div>

        <motion.div
          className="history-icon"
          initial={{ scale: 0.7, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 180,
            delay: 0.2,
          }}
        >
          <History size={22} />
        </motion.div>
      </motion.div>

      {/* Statistics */}
      <motion.div
        className="history-stats"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <motion.div
              className="history-stat-card"
              key={stat.title}
              variants={itemVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              <motion.div
                whileHover={{
                  scale: 1.12,
                  rotate: -5,
                }}
                transition={{ duration: 0.2 }}
              >
                <Icon size={20} />
              </motion.div>

              <div>
                <span>{stat.title}</span>
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                >
                  {stat.value}
                </motion.h2>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* History Table */}
      <motion.div
        className="history-table-card"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        <motion.div
          className="history-table-header"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <div>
            <h2>Previous Research Activities</h2>
            <p>History of business research requests</p>
          </div>

          <motion.span
            whileHover={{ scale: 1.05 }}
          >
            {researchHistory.length} Records
          </motion.span>
        </motion.div>

        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>Research Name</th>
                <th>Location</th>
                <th>Category</th>
                <th>Date</th>
                <th>Results</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {researchHistory.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.4 + index * 0.1,
                  }}
                >
                  <td>
                    <strong>{item.name}</strong>
                  </td>

                  <td>
                    <span className="history-location">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </td>

                  <td>
                    <span className="history-category">
                      <Building2 size={14} />
                      {item.category}
                    </span>
                  </td>

                  <td>
                    <span className="history-date">
                      <CalendarDays size={14} />
                      {item.date}
                    </span>
                  </td>

                  <td>{item.results}</td>

                  <td>
                    <motion.span
                      className={`history-status ${item.status.toLowerCase()}`}
                      whileHover={{ scale: 1.06 }}
                    >
                      {item.status}
                    </motion.span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

    </motion.div>
  )
}
