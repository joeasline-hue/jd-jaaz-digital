
import { motion } from 'framer-motion'

import {
  MapPin,
  Globe,
  Users,
  Search,
  Database,
  Plug,
  ShieldCheck,
} from 'lucide-react'

import './data-sources.css'

const dataSources = [
  {
    id: 1,
    name: 'Google Maps',
    category: 'Business Discovery',
    description: 'Discover businesses based on location and category.',
    icon: MapPin,
    information: [
      'Business Name',
      'Business Category',
      'Address & Location',
      'Phone Number',
      'Website',
      'Google Maps URL',
    ],
    status: 'Not Connected',
  },
  {
    id: 2,
    name: 'Official Websites',
    category: 'Website Research',
    description: 'Research company websites and publicly available information.',
    icon: Globe,
    information: [
      'Website URL',
      'About Company',
      'Services',
      'Contact Details',
      'Website Quality',
    ],
    status: 'Not Connected',
  },
  {
    id: 3,
    name: 'Facebook',
    category: 'Social Media Research',
    description: 'Research publicly accessible business Facebook pages.',
    icon: Users,
    information: [
      'Page Name',
      'Page URL',
      'Public Activity',
      'Business Information',
    ],
    status: 'Not Connected',
  },
  {
    id: 4,
    name: 'Instagram',
    category: 'Social Media Research',
    description: 'Analyse publicly accessible business Instagram profiles.',
    icon: Globe,
    information: [
      'Username',
      'Profile URL',
      'Public Posts',
      'Profile Activity',
    ],
    status: 'Not Connected',
  },
  {
    id: 5,
    name: 'LinkedIn',
    category: 'Professional Research',
    description: 'Research publicly available company information.',
    icon: Users,
    information: [
      'Company Name',
      'Industry',
      'Company Profile',
      'Public Information',
    ],
    status: 'Not Connected',
  },
  {
    id: 6,
    name: 'Web Search',
    category: 'Additional Research',
    description: 'Discover and cross-check information from public web pages.',
    icon: Search,
    information: [
      'Source URL',
      'Business Information',
      'Public References',
      'Additional Details',
    ],
    status: 'Not Connected',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
}

export default function DataSources() {
  return (
    <motion.div
      className="data-sources-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Header */}
      <motion.div
        className="data-sources-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div>
          <h1>Data Sources</h1>
          <p>
            Manage research sources and monitor their integration status.
          </p>
        </div>

        <motion.div
          className="data-sources-header-icon"
          initial={{ scale: 0.7, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 180,
            delay: 0.2,
          }}
        >
          <Database size={23} />
        </motion.div>
      </motion.div>

      {/* Overview */}
      <motion.div
        className="source-overview"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >

        <motion.div
          className="source-overview-card"
          variants={itemVariants}
          whileHover={{ y: -5 }}
        >
          <Database size={21} />
          <div>
            <span>Total Sources</span>
            <h2>{dataSources.length}</h2>
          </div>
        </motion.div>

        <motion.div
          className="source-overview-card"
          variants={itemVariants}
          whileHover={{ y: -5 }}
        >
          <Plug size={21} />
          <div>
            <span>Connected Sources</span>
            <h2>0</h2>
          </div>
        </motion.div>

        <motion.div
          className="source-overview-card"
          variants={itemVariants}
          whileHover={{ y: -5 }}
        >
          <ShieldCheck size={21} />
          <div>
            <span>Pending Integration</span>
            <h2>{dataSources.length}</h2>
          </div>
        </motion.div>

      </motion.div>

      {/* Source List */}
      <motion.section
        className="sources-section"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
      >

        <div className="sources-section-heading">
          <div>
            <h2>Available Data Sources</h2>
            <p>
              Research platforms planned for JD Digital integration.
            </p>
          </div>

          <motion.span
            className="source-count"
            whileHover={{ scale: 1.05 }}
          >
            {dataSources.length} Sources
          </motion.span>
        </div>

        {/* Animated Source Cards */}
        <motion.div
          className="sources-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {dataSources.map((source) => {
            const Icon = source.icon

            return (
              <motion.div
                className="source-card"
                key={source.id}
                variants={itemVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
              >

                <div className="source-card-header">

                  <motion.div
                    className="source-icon"
                    whileHover={{
                      scale: 1.12,
                      rotate: -5,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon size={23} />
                  </motion.div>

                  <motion.span
                    className="source-status"
                    whileHover={{ scale: 1.05 }}
                  >
                    {source.status}
                  </motion.span>

                </div>

                <h3>{source.name}</h3>

                <span className="source-category">
                  {source.category}
                </span>

                <p className="source-description">
                  {source.description}
                </p>

                <div className="source-information">

                  <strong>Information to Collect</strong>

                  <ul>
                    {source.information.map((item, index) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: 0.4 + index * 0.04,
                        }}
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>

                </div>

                <div className="source-card-footer">
                  <span>Integration pending</span>
                </div>

              </motion.div>
            )
          })}

        </motion.div>
      </motion.section>

      {/* Information */}
      <motion.div
        className="source-info-note"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.6 }}
      >
        <ShieldCheck size={20} />

        <div>
          <strong>Integration Status</strong>
          <p>
            No external data sources are currently connected to this
            application. API and MCP integrations will be implemented
            during backend development.
          </p>
        </div>
      </motion.div>

    </motion.div>
  )
}
