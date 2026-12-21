
import { motion } from 'framer-motion'

import {
  FileSpreadsheet,
  FileText,
  Download,
  Building2,
  ShieldCheck,
  Clock,
  BarChart3,
} from 'lucide-react'

import './reports.css'

const reportStats = [
  {
    title: 'Total Businesses',
    value: '1,248',
    icon: Building2,
  },
  {
    title: 'Verified Records',
    value: '724',
    icon: ShieldCheck,
  },
  {
    title: 'Pending Verification',
    value: '386',
    icon: Clock,
  },
  {
    title: 'Research Completed',
    value: '856',
    icon: BarChart3,
  },
]

const reportTypes = [
  {
    title: 'Complete Business Report',
    description:
      'Business details, contact information, online presence, opportunities and verification data.',
    format: 'Excel (.xlsx)',
    icon: FileSpreadsheet,
  },
  {
    title: 'Research Summary Report',
    description:
      'Overview of collected businesses, research activity and collection statistics.',
    format: 'PDF (.pdf)',
    icon: FileText,
  },
  {
    title: 'Data Verification Report',
    description:
      'Verified, pending, unavailable and conflicting business information.',
    format: 'Excel (.xlsx)',
    icon: ShieldCheck,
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

export default function Reports() {
  return (
    <motion.div
      className="reports-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Page Header */}
      <motion.div
        className="reports-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div>
          <h1>Reports & Exports</h1>
          <p>
            Generate business research reports and manage exports.
          </p>
        </div>
      </motion.div>

      {/* Report Statistics */}
      <motion.div
        className="report-stats"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {reportStats.map((item) => {
          const Icon = item.icon

          return (
            <motion.div
              className="report-stat-card"
              key={item.title}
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
                <Icon size={21} />
              </motion.div>

              <div>
                <span>{item.title}</span>
                <h2>{item.value}</h2>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Available Report Types */}
      <motion.section
        className="report-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
      >
        <div className="report-section-heading">
          <div>
            <h2>Available Report Types</h2>
            <p>Choose the report you want to generate.</p>
          </div>
        </div>

        <motion.div
          className="report-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {reportTypes.map((report) => {
            const Icon = report.icon

            return (
              <motion.div
                className="report-card"
                key={report.title}
                variants={itemVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
              >
                <motion.div
                  className="report-card-icon"
                  whileHover={{
                    scale: 1.1,
                    rotate: -5,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon size={24} />
                </motion.div>

                <h3>{report.title}</h3>
                <p>{report.description}</p>

                <div className="report-card-footer">
                  <span>{report.format}</span>

                  <motion.button
                    type="button"
                    disabled
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Download size={16} />
                    Export
                  </motion.button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </motion.section>

      {/* Export Notice */}
      <motion.div
        className="report-note"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.55 }}
      >
        <FileText size={20} />

        <div>
          <strong>Export functionality is pending</strong>
          <p>
            Report previews use sample data. Actual Excel and PDF
            generation will be implemented during backend development.
          </p>
        </div>
      </motion.div>

    </motion.div>
  )
}
