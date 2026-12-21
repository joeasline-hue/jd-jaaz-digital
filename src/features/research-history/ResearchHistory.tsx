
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

export default function ResearchHistory() {
  return (
    <div className="history-page">
      <div className="history-header">
        <div>
          <h1>Research History</h1>
          <p>View and track your previous business research activities.</p>
        </div>
        <div className="history-icon">
          <History size={22} />
        </div>
      </div>

      <div className="history-stats">
        <div className="history-stat-card">
          <History size={20} />
          <div>
            <span>Total Research</span>
            <h2>{researchHistory.length}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <CheckCircle2 size={20} />
          <div>
            <span>Completed</span>
            <h2>{researchHistory.filter(item => item.status === 'Completed').length}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <Clock size={20} />
          <div>
            <span>Pending</span>
            <h2>{researchHistory.filter(item => item.status === 'Pending').length}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <XCircle size={20} />
          <div>
            <span>Failed</span>
            <h2>{researchHistory.filter(item => item.status === 'Failed').length}</h2>
          </div>
        </div>
      </div>

      <div className="history-table-card">
        <div className="history-table-header">
          <div>
            <h2>Previous Research Activities</h2>
            <p>History of business research requests</p>
          </div>
          <span>{researchHistory.length} Records</span>
        </div>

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
              {researchHistory.map(item => (
                <tr key={item.id}>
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
                    <span className={`history-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
