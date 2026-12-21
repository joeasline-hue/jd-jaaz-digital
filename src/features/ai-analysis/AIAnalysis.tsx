
import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Globe,
  TrendingUp,
  Target,
  Search,
  Lightbulb,
  ChartNoAxesCombined,
} from 'lucide-react'

import './ai-analysis.css'

const analysisCards = [
  {
    title: 'Website Analysis',
    description: 'Identify website availability and improvement opportunities.',
    icon: Globe,
    status: 'Pending Analysis',
  },
  {
    title: 'Digital Marketing Analysis',
    description: 'Evaluate digital marketing activities and gaps.',
    icon: TrendingUp,
    status: 'Pending Analysis',
  },
  {
    title: 'SEO Analysis',
    description: 'Identify search engine optimization opportunities.',
    icon: Search,
    status: 'Pending Analysis',
  },
  {
    title: 'Competitor Analysis',
    description: 'Understand business positioning and competitors.',
    icon: Target,
    status: 'Pending Analysis',
  },
  {
    title: 'JD Service Recommendations',
    description: 'Identify suitable services for potential clients.',
    icon: Lightbulb,
    status: 'Pending Analysis',
  },
  {
    title: 'Business Opportunity Score',
    description: 'Evaluate potential business opportunities.',
    icon: ChartNoAxesCombined,
    status: 'Pending Analysis',
  },
]

const gridAnimation = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardAnimation = {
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
      duration: 0.45,
      ease: 'easeOut' as const,
    },
  },
}

export default function AIAnalysis() {
  return (
    <motion.div
      className="ai-analysis-page"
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
          <h2>AI Research & Analysis</h2>
          <p>
            Analyse business information and identify
            opportunities for JD Digital.
          </p>
        </div>
      </motion.div>

      {/* AI Overview */}
      <motion.div
        className="ai-analysis-overview"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <motion.div
          className="ai-overview-icon"
          initial={{ scale: 0.7, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 180,
            delay: 0.25,
          }}
        >
          <BrainCircuit size={28} />
        </motion.div>

        <div>
          <h3>AI Business Intelligence</h3>
          <p>
            Review business data, identify digital gaps,
            and generate service recommendations.
          </p>
          <span className="ai-status">
            Frontend Demo – AI Not Connected
          </span>
        </div>
      </motion.div>

      {/* Analysis Cards */}
      <motion.div
        className="ai-analysis-grid"
        variants={gridAnimation}
        initial="hidden"
        animate="visible"
      >
        {analysisCards.map((card) => {
          const Icon = card.icon

          return (
            <motion.div
              className="ai-analysis-card"
              key={card.title}
              variants={cardAnimation}
              whileHover={{
                y: -6,
                transition: { duration: 0.2 },
              }}
            >
              <motion.div
                className="ai-card-icon"
                whileHover={{
                  scale: 1.1,
                  rotate: -5,
                }}
                transition={{ duration: 0.2 }}
              >
                <Icon size={22} />
              </motion.div>

              <h3>{card.title}</h3>

              <p>{card.description}</p>

              <motion.span
                className="ai-card-status"
                whileHover={{ scale: 1.04 }}
              >
                {card.status}
              </motion.span>
            </motion.div>
          )
        })}
      </motion.div>

    </motion.div>
  )
}
