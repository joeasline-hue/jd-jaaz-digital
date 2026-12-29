import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { TrendingUp } from 'lucide-react'

interface StatCardProps {
  title: string
  value: ReactNode
  change: string
  description: string
  icon: LucideIcon
  color: 'orange' | 'blue' | 'teal' | 'purple'
  index: number
}

const StatCard = ({
  title,
  value,
  change,
  description,
  icon: Icon,
  color,
  index,
}: StatCardProps) => {
  return (
    <motion.div
      className="dashboard-stat-card"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
    >
      <div className="stat-card-top">
        <div className={`stat-icon ${color}`}>
          <Icon size={20} />
        </div>

        <span className="stat-change">
          <TrendingUp size={13} />
          {change}
        </span>
      </div>

      <div className="stat-value">{value}</div>
      <div className="stat-title">{title}</div>
      <div className="stat-description">{description}</div>
    </motion.div>
  )
}

export default StatCard