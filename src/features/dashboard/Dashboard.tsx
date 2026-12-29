
import { useState } from 'react'
import { motion } from 'framer-motion'

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock3,
  Globe2,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'

import PageHeader from '../../components/common/PageHeader'
import Card from '../../components/common/card/Card'
import Badge from '../../components/common/badge/Badger'
import Button from '../../components/common/button/Button'

import StatCard from '../../components/dashboard/StatCard'
import AnimatedNumber from '../../components/dashboard/AnimatedNumber'

import '../../styles/dashboard.css'

// Dashboard Statistics - Demo Data
const stats = [
  {
    title: 'Total Businesses',
    value: '1,246',
    change: '+12.8%',
    description: 'Compared to last month',
    icon: Building2,
    color: 'orange',
  },
  {
    title: 'Research Completed',
    value: '856',
    change: '+8.4%',
    description: 'Compared to last month',
    icon: Search,
    color: 'blue',
  },
  {
    title: 'Verified Records',
    value: '724',
    change: '+16.2%', 
    description: 'Compared to last month',
    icon: ShieldCheck,
    color: 'teal',
  },
  {
    title: 'New Opportunities',
    value: '186',
    change: '+5.7%',
    description: 'Compared to last month',
    icon: TrendingUp,
    color: 'purple',
  },
]

// Recent Businesses - Demo Data
const businesses = [
  {
    name: 'ABC Digital Solutions',
    category: 'Digital Marketing',
    location: 'Chennai',
    status: 'Verified',
    date: '21 Dec 2026',
    initials: 'AB',
  },
  {
    name: 'Creative Web Studio',
    category: 'Web Development',
    location: 'Coimbatore',
    status: 'Pending',
    date: '20 Dec 2026',
    initials: 'CW',
  },
  {
    name: 'Bright Media Agency',
    category: 'Advertising',
    location: 'Tiruchirappalli',
    status: 'Verified',
    date: '19 Dec 2026',
    initials: 'BM',
  },
  {
    name: 'NextGen Technologies',
    category: 'IT Services',
    location: 'Salem',
    status: 'Needs Review',
    date: '18 Dec 2026',
    initials: 'NT',
  },
]

// Business Categories - Demo Data
const categories = [
  { name: 'Digital Marketing', count: 420, percent: 85 },
  { name: 'IT Services', count: 310, percent: 65 },
  { name: 'Web Development', count: 245, percent: 52 },
  { name: 'Advertising', count: 168, percent: 36 },
]

// Monthly Research - Demo Data
const monthlyData = [
  { month: 'Jul', value: 35 },
  { month: 'Aug', value: 48 },
  { month: 'Sep', value: 42 },
  { month: 'Oct', value: 68 },
  { month: 'Nov', value: 58 },
  { month: 'Dec', value: 88 },
]

// Research Activity Filter Data
const activityRanges = {
  '7days': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [35, 48, 42, 68, 58, 88, 75],
  },
  '30days': {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    values: [42, 65, 55, 88],
  },
  '90days': {
    labels: ['Month 1', 'Month 2', 'Month 3'],
    values: [38, 62, 88],
  },
}

// Generate Research Chart Paths
function createChartPath(values: number[]) {
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 700
    const y = 200 - value * 1.8

    return { x, y }
  })

  const line = points
    .map((point, index) => {
      return `${index === 0 ? 'M' : 'L'}${point.x} ${point.y}`
    })
    .join(' ')

  const area = `${line} L700 220 L0 220 Z`

  const lastPointY = points[points.length - 1].y

  return {
    line,
    area,
    lastPointY,
  }
}

function Dashboard() {
  const navigate = useNavigate()

  const [selectedRange, setSelectedRange] =
    useState<keyof typeof activityRanges>('7days')

  const currentActivity = activityRanges[selectedRange]
  const chartPath = createChartPath(currentActivity.values)

  return (
    <div className="dashboard-page">

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <PageHeader
          title="Dashboard Overview"
          description="Monitor your research activities and business opportunities."
        />
      </motion.div>

      {/* Statistics Cards */}
      <div className="dashboard-stats-grid">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={
              <AnimatedNumber
                value={Number(stat.value.replace(/,/g, ''))}
              />
            }
            change={stat.change}
            description={stat.description}
            icon={stat.icon}
            color={stat.color as 'orange' | 'blue' | 'teal' | 'purple'}
            index={index}
          />
        ))}
      </div>

      {/* Main Charts */}
      <div className="dashboard-main-grid">

        {/* Research Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="dashboard-panel activity-panel">
            <div className="panel-header">
              <div>
                <h3>Research Activity</h3>
                <p>Business research performance over time</p>
              </div>

              <select
                className="dashboard-select"
                value={selectedRange}
                onChange={(event) =>
                  setSelectedRange(
                    event.target.value as keyof typeof activityRanges
                  )
                }
                aria-label="Select research activity period"
              >
                <option value="7days">Last 7 days</option>
                <option value="30days">Last 30 days</option>
                <option value="90days">Last 90 days</option>
              </select>
            </div>

            <div className="activity-summary">
              <div>
                <span className="summary-label">Total Research</span>
                <strong>856</strong>
              </div>

              <div className="summary-trend">
                <TrendingUp size={15} />
                18.6% increase
              </div>
            </div>

            <div className="activity-chart">
              <div className="chart-y-labels">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>

              <div className="activity-chart-area">
                <div className="chart-grid-lines">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <svg
                  viewBox="0 0 700 220"
                  preserveAspectRatio="none"
                  className="activity-svg"
                  role="img"
                  aria-label={`Illustrative research activity trend for ${
                    selectedRange === '7days'
                      ? 'last 7 days'
                      : selectedRange === '30days'
                        ? 'last 30 days'
                        : 'last 90 days'
                  }`}
                >
                  <defs>
                    <linearGradient
                      id="activityFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#FF6B2C"
                        stopOpacity="0.28"
                      />
                      <stop
                        offset="100%"
                        stopColor="#FF6B2C"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>

                  <motion.path
                    key={`area-${selectedRange}`}
                    d={chartPath.area}
                    fill="url(#activityFill)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  />

                  <motion.path
                    key={`line-${selectedRange}`}
                    d={chartPath.line}
                    fill="none"
                    stroke="#FF6B2C"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 1.5,
                      ease: 'easeInOut',
                    }}
                  />

                  <motion.circle
                    key={`point-${selectedRange}`}
                    cx="700"
                    cy={chartPath.lastPointY}
                    r="5"
                    fill="#FF6B2C"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.3, duration: 0.3 }}
                    style={{ transformOrigin: '700px center' }}
                  />
                </svg>
              </div>
            </div>

            <div className="chart-x-labels">
              {currentActivity.labels.map((label, index) => (
                <motion.span
                  key={label}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  {label}
                </motion.span>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Verification Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="dashboard-panel verification-panel">
            <div className="panel-header">
              <div>
                <h3>Verification Status</h3>
                <p>Business data quality overview</p>
              </div>

              <Button
                variant="secondary"
                className="panel-icon-btn"
                onClick={() => navigate('/data-verification')}
                aria-label="Open data verification"
              >
                <ArrowUpRight size={17} />
              </Button>
            </div>

            <div className="verification-chart-wrap">
              <motion.div
                className="verification-donut"
                initial={{ opacity: 0, scale: 0.7, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
              >
                <div className="donut-center">
                  <strong>1,248</strong>
                  <span>Total Records</span>
                </div>
              </motion.div>
            </div>

            <div className="verification-legend">
              <div>
                <span className="legend-dot verified-dot" />
                <span>Verified</span>
                <strong>724</strong>
              </div>

              <div>
                <span className="legend-dot pending-dot" />
                <span>Pending</span>
                <strong>386</strong>
              </div>

              <div>
                <span className="legend-dot issue-dot" />
                <span>Issues</span>
                <strong>138</strong>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Secondary Charts */}
      <div className="dashboard-secondary-grid">

        {/* Business Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="dashboard-panel">
            <div className="panel-header">
              <div>
                <h3>Business Categories</h3>
                <p>Distribution by industry</p>
              </div>

              <Globe2 size={19} className="panel-muted-icon" />
            </div>

            <div className="category-list">
              {categories.map((category, index) => (
                <div className="category-item" key={category.name}>
                  <div className="category-info">
                    <span>{category.name}</span>
                    <strong>{category.count}</strong>
                  </div>

                  <div className="category-track">
                    <motion.div
                      className="category-progress"
                      initial={{ width: 0 }}
                      animate={{ width: `${category.percent}%` }}
                      transition={{
                        duration: 1.2,
                        delay: 0.6 + index * 0.12,
                        ease: 'easeOut',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Monthly Research */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="dashboard-panel">
            <div className="panel-header">
              <div>
                <h3>Monthly Research</h3>
                <p>Research volume by month</p>
              </div>

              <span className="chart-year">2026</span>
            </div>

            <div className="monthly-chart">
              {monthlyData.map((item, index) => (
                <div className="monthly-bar-item" key={item.month}>
                  <div className="monthly-bar-track">
                    <motion.div
                      className="monthly-bar"
                      initial={{ height: 0 }}
                      animate={{ height: `${item.value}%` }}
                      transition={{
                        duration: 1,
                        delay: 0.6 + index * 0.1,
                        ease: 'easeOut',
                      }}
                      title={`${item.value}%`}
                    />
                  </div>

                  <span>{item.month}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Opportunity Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="dashboard-panel opportunity-panel">
            <div className="panel-header">
              <div>
                <h3>Opportunity Score</h3>
                <p>Potential JD Digital leads</p>
              </div>

              <Sparkles size={19} className="opportunity-icon" />
            </div>

            <div className="opportunity-score">
              <strong>
                78<span>/100</span>
              </strong>

              <span className="opportunity-status">
                Good Potential
              </span>
            </div>

            <div className="opportunity-track">
              <motion.div
                className="opportunity-progress"
                initial={{ width: 0 }}
                animate={{ width: '78%' }}
                transition={{
                  duration: 1.3,
                  delay: 0.8,
                  ease: 'easeOut',
                }}
              />
            </div>

            <p className="opportunity-description">
              186 businesses have potential digital marketing or website
              improvement opportunities.
            </p>

            <Button
              variant="primary"
              className="text-action-btn"
              onClick={() => navigate('/ai-analysis')}
            >
              Explore Opportunities <ArrowRight size={15} />
            </Button>
          </Card>
        </motion.div>
      </div>

      {/* Recent Businesses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Card className="dashboard-panel recent-businesses-panel">
          <div className="panel-header">
            <div>
              <h3>Recent Businesses</h3>
              <p>Latest businesses added to your research database</p>
            </div>

            <Button
              variant="secondary"
              className="text-action-btn"
              onClick={() => navigate('/all-businesses')}
            >
              View All <ArrowRight size={15} />
            </Button>
          </div>

          <div className="business-table-wrapper">
            <table className="business-table">
              <thead>
                <tr>
                  <th>Business Name</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Research Date</th>
                  <th />
                </tr>
              </thead>

              <tbody>
                {businesses.map((business, index) => (
                  <motion.tr
                    key={business.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.9 + index * 0.08,
                    }}
                  >
                    <td>
                      <div className="business-name-cell">
                        <div className="business-avatar">
                          {business.initials}
                        </div>

                        <strong>{business.name}</strong>
                      </div>
                    </td>

                    <td>{business.category}</td>

                    <td>
                      <span className="location-cell">
                        <MapPin size={13} />
                        {business.location}
                      </span>
                    </td>

                    <td>
                      <Badge
                        variant={
                          business.status === 'Verified'
                            ? 'success'
                            : business.status === 'Pending'
                              ? 'warning'
                              : 'danger'
                        }
                      >
                        {business.status}
                      </Badge>
                    </td>

                    <td>{business.date}</td>

                    <td>
                      <Button
                        variant="secondary"
                        className="table-action-btn"
                        onClick={() => navigate('/business-profiles')}
                        aria-label={`View ${business.name}`}
                      >
                        <ArrowUpRight size={16} />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.section
        className="dashboard-quick-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <div className="quick-action-heading">
          <h3>Quick Actions</h3>
          <p>Access your frequently used tools</p>
        </div>

        <div className="quick-action-grid">
          <motion.div
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant="secondary"
              onClick={() => navigate('/business-research')}
            >
              <span className="quick-action-icon orange">
                <Search size={19} />
              </span>

              <span>
                <strong>Start Research</strong>
                <small>Discover new businesses</small>
              </span>

              <ArrowRight size={16} className="quick-action-arrow" />
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant="secondary"
              onClick={() => navigate('/data-verification')}
            >
              <span className="quick-action-icon teal">
                <ShieldCheck size={19} />
              </span>

              <span>
                <strong>Verify Data</strong>
                <small>Review business records</small>
              </span>

              <ArrowRight size={16} className="quick-action-arrow" />
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant="secondary"
              onClick={() => navigate('/reports')}
            >
              <span className="quick-action-icon blue">
                <Building2 size={19} />
              </span>

              <span>
                <strong>Generate Reports</strong>
                <small>View research reports</small>
              </span>

              <ArrowRight size={16} className="quick-action-arrow" />
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Demo Data Notice */}
      <motion.div
        className="dashboard-demo-note"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.1 }}
      >
        <Clock3 size={14} />
        Dashboard figures and charts are currently sample demo data.
        Live research data will be connected during backend integration.
      </motion.div>

    </div>
  )
}

export default Dashboard
