
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock3,
  Globe2,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import '../../styles/dashboard.css'

const stats = [
  {
    title: 'Total Businesses',
    value: '1,248',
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

const categories = [
  { name: 'Digital Marketing', count: 420, percent: 85 },
  { name: 'IT Services', count: 310, percent: 65 },
  { name: 'Web Development', count: 245, percent: 52 },
  { name: 'Advertising', count: 168, percent: 36 },
]

const monthlyData = [
  { month: 'Jul', value: 35 },
  { month: 'Aug', value: 48 },
  { month: 'Sep', value: 42 },
  { month: 'Oct', value: 68 },
  { month: 'Nov', value: 58 },
  { month: 'Dec', value: 88 },
]

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="dashboard-page">

      {/* Page Header */}
      <div className="dashboard-header">
        <div>
          <div className="dashboard-eyebrow">
            <Activity size={14} />
            BUSINESS INTELLIGENCE
          </div>
          <h1>Dashboard Overview</h1>
          <p>Monitor your research activities and business opportunities.</p>
        </div>

        <div className="dashboard-header-actions">
          <button
            className="dashboard-secondary-btn"
            onClick={() => navigate('/reports')}
          >
            View Reports <ArrowUpRight size={16} />
          </button>

          <button
            className="dashboard-primary-btn"
            onClick={() => navigate('/business-research')}
          >
            <Plus size={17} /> New Research
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="dashboard-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div className="dashboard-stat-card" key={stat.title}>
              <div className="stat-card-top">
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={20} />
                </div>
                <span className="stat-change">
                  <TrendingUp size={13} />
                  {stat.change}
                </span>
              </div>

              <div className="stat-value">{stat.value}</div>
              <div className="stat-title">{stat.title}</div>
              <div className="stat-description">{stat.description}</div>
            </div>
          )
        })}
      </div>

      {/* Main Charts */}
      <div className="dashboard-main-grid">

        {/* Research Activity */}
        <section className="dashboard-panel activity-panel">
          <div className="panel-header">
            <div>
              <h3>Research Activity</h3>
              <p>Business research performance over time</p>
            </div>

            <select className="dashboard-select" defaultValue="7days">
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
                aria-label="Illustrative research activity trend"
              >
                <defs>
                  <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF6B2C" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#FF6B2C" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <path
                  d="M0 175 C40 160 55 130 100 145 S160 165 200 115 S270 135 300 95 S370 115 400 80 S470 100 500 65 S570 95 600 45 S660 60 700 25 L700 220 L0 220 Z"
                  fill="url(#activityFill)"
                />

                <path
                  d="M0 175 C40 160 55 130 100 145 S160 165 200 115 S270 135 300 95 S370 115 400 80 S470 100 500 65 S570 95 600 45 S660 60 700 25"
                  fill="none"
                  stroke="#FF6B2C"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <circle cx="700" cy="25" r="5" fill="#FF6B2C" />
              </svg>
            </div>
          </div>

          <div className="chart-x-labels">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </section>

        {/* Verification Donut */}
        <section className="dashboard-panel verification-panel">
          <div className="panel-header">
            <div>
              <h3>Verification Status</h3>
              <p>Business data quality overview</p>
            </div>
            <button
              className="panel-icon-btn"
              onClick={() => navigate('/data-verification')}
              aria-label="Open data verification"
            >
              <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="verification-chart-wrap">
            <div className="verification-donut">
              <div className="donut-center">
                <strong>1,248</strong>
                <span>Total Records</span>
              </div>
            </div>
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
        </section>
      </div>

      {/* Secondary Charts */}
      <div className="dashboard-secondary-grid">

        {/* Categories */}
        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h3>Business Categories</h3>
              <p>Distribution by industry</p>
            </div>
            <Globe2 size={19} className="panel-muted-icon" />
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <div className="category-item" key={category.name}>
                <div className="category-info">
                  <span>{category.name}</span>
                  <strong>{category.count}</strong>
                </div>
                <div className="category-track">
                  <div
                    className="category-progress"
                    style={{ width: `${category.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Monthly Research */}
        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h3>Monthly Research</h3>
              <p>Research volume by month</p>
            </div>
            <span className="chart-year">2026</span>
          </div>

          <div className="monthly-chart">
            {monthlyData.map((item) => (
              <div className="monthly-bar-item" key={item.month}>
                <div className="monthly-bar-track">
                  <div
                    className="monthly-bar"
                    style={{ height: `${item.value}%` }}
                    title={`${item.value}%`}
                  />
                </div>
                <span>{item.month}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Opportunity Score */}
        <section className="dashboard-panel opportunity-panel">
          <div className="panel-header">
            <div>
              <h3>Opportunity Score</h3>
              <p>Potential JD Digital leads</p>
            </div>
            <Sparkles size={19} className="opportunity-icon" />
          </div>

          <div className="opportunity-score">
            <strong>78<span>/100</span></strong>
            <span className="opportunity-status">Good Potential</span>
          </div>

          <div className="opportunity-track">
            <div className="opportunity-progress" />
          </div>

          <p className="opportunity-description">
            186 businesses have potential digital marketing or website
            improvement opportunities.
          </p>

          <button
            className="text-action-btn"
            onClick={() => navigate('/ai-analysis')}
          >
            Explore Opportunities <ArrowRight size={15} />
          </button>
        </section>
      </div>

      {/* Recent Businesses */}
      <section className="dashboard-panel recent-businesses-panel">
        <div className="panel-header">
          <div>
            <h3>Recent Businesses</h3>
            <p>Latest businesses added to your research database</p>
          </div>

          <button
            className="text-action-btn"
            onClick={() => navigate('/all-businesses')}
          >
            View All <ArrowRight size={15} />
          </button>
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
              {businesses.map((business) => (
                <tr key={business.name}>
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
                    <span
                      className={`business-status ${
                        business.status === 'Verified'
                          ? 'status-verified'
                          : business.status === 'Pending'
                            ? 'status-pending'
                            : 'status-review'
                      }`}
                    >
                      {business.status === 'Verified' && <CheckCircle2 size={12} />}
                      {business.status === 'Pending' && <Clock3 size={12} />}
                      {business.status === 'Needs Review' && <ShieldCheck size={12} />}
                      {business.status}
                    </span>
                  </td>
                  <td>{business.date}</td>
                  <td>
                    <button
                      className="table-action-btn"
                      onClick={() => navigate('/business-profiles')}
                      aria-label={`View ${business.name}`}
                    >
                      <ArrowUpRight size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="dashboard-quick-actions">
        <div className="quick-action-heading">
          <h3>Quick Actions</h3>
          <p>Access your frequently used tools</p>
        </div>

        <div className="quick-action-grid">
          <button onClick={() => navigate('/business-research')}>
            <span className="quick-action-icon orange">
              <Search size={19} />
            </span>
            <span>
              <strong>Start Research</strong>
              <small>Discover new businesses</small>
            </span>
            <ArrowRight size={16} className="quick-action-arrow" />
          </button>

          <button onClick={() => navigate('/data-verification')}>
            <span className="quick-action-icon teal">
              <ShieldCheck size={19} />
            </span>
            <span>
              <strong>Verify Data</strong>
              <small>Review business records</small>
            </span>
            <ArrowRight size={16} className="quick-action-arrow" />
          </button>

          <button onClick={() => navigate('/reports')}>
            <span className="quick-action-icon blue">
              <Building2 size={19} />
            </span>
            <span>
              <strong>Generate Reports</strong>
              <small>View research reports</small>
            </span>
            <ArrowRight size={16} className="quick-action-arrow" />
          </button>
        </div>
      </section>

      <div className="dashboard-demo-note">
        <Clock3 size={14} />
        Dashboard figures and charts are currently sample demo data.
        Live research data will be connected during backend integration.
      </div>
    </div>
  )
}

export default Dashboard
