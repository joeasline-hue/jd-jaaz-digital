
import { motion } from 'framer-motion'

import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  ExternalLink,
} from 'lucide-react'

import './data-verification.css'

const verificationStats = [
  { title: 'Total Records', value: '1,248', icon: ShieldCheck },
  { title: 'Verified Records', value: '724', icon: CheckCircle2 },
  { title: 'Pending Verification', value: '386', icon: Clock },
  { title: 'Issues Found', value: '138', icon: AlertTriangle },
]

const verificationRecords = [
  {
    name: 'ABC Digital Solutions',
    source: 'Google Maps',
    website: 'Available',
    phone: 'Available',
    status: 'Verified',
  },
  {
    name: 'Creative Web Studio',
    source: 'Google Maps',
    website: 'Not Available',
    phone: 'Available',
    status: 'Pending',
  },
  {
    name: 'Bright Media Agency',
    source: 'Website',
    website: 'Available',
    phone: 'Conflicting',
    status: 'Issue Found',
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
    y: 20,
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

export default function DataVerification() {
  return (
    <motion.div
      className="verification-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Page Heading */}
      <motion.div
        className="page-heading"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h2>Data Verification</h2>
          <p>
            Review business information, verify sources,
            and identify data quality issues.
          </p>
        </div>
      </motion.div>

      {/* Verification Statistics */}
      <motion.div
        className="verification-stats"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {verificationStats.map((stat) => {
          const Icon = stat.icon

          return (
            <motion.div
              className="verification-stat-card"
              key={stat.title}
              variants={itemVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.2 },
              }}
            >
              <motion.div
                className="verification-stat-icon"
                whileHover={{
                  scale: 1.12,
                  rotate: -5,
                }}
                transition={{ duration: 0.2 }}
              >
                <Icon size={21} />
              </motion.div>

              <div>
                <p>{stat.title}</p>
                <h3>{stat.value}</h3>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Verification Table */}
      <motion.div
        className="verification-table-card"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.25 }}
      >

        <motion.div
          className="verification-table-heading"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <div>
            <h3>Verification Records</h3>
            <p>Business data quality overview</p>
          </div>

          <motion.button
            className="verification-filter"
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Search size={16} />
            Review Records
          </motion.button>
        </motion.div>

        <div className="verification-table-wrapper">
          <table className="verification-table">
            <thead>
              <tr>
                <th>Business Name</th>
                <th>Source</th>
                <th>Website</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {verificationRecords.map((record, index) => (
                <motion.tr
                  key={record.name}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.4 + index * 0.1,
                  }}
                >
                  <td>{record.name}</td>
                  <td>{record.source}</td>
                  <td>{record.website}</td>
                  <td>{record.phone}</td>
                  <td>
                    <motion.span
                      className={`verification-status ${
                        record.status === 'Verified'
                          ? 'verified'
                          : record.status === 'Pending'
                            ? 'pending'
                            : 'issue'
                      }`}
                      whileHover={{ scale: 1.05 }}
                    >
                      {record.status}
                    </motion.span>
                  </td>
                  <td>
                    <motion.button
                      className="verification-action"
                      type="button"
                      title="View record"
                      whileHover={{
                        scale: 1.12,
                        rotate: 5,
                      }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ExternalLink size={16} />
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

      </motion.div>

      {/* Demo Notice */}
      <motion.p
        className="verification-note"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        Note: Sample frontend data for demonstration.
        Actual source verification will be implemented
        during backend integration.
      </motion.p>

    </motion.div>
  )
}
