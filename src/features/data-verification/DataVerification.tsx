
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

export default function DataVerification() {
  return (
    <div className="verification-page">

      <div className="page-heading">
        <div>
          <h2>Data Verification</h2>
          <p>
            Review business information, verify sources,
            and identify data quality issues.
          </p>
        </div>
      </div>

      <div className="verification-stats">
        {verificationStats.map((stat) => {
          const Icon = stat.icon

          return (
            <div className="verification-stat-card" key={stat.title}>
              <div className="verification-stat-icon">
                <Icon size={21} />
              </div>

              <div>
                <p>{stat.title}</p>
                <h3>{stat.value}</h3>
              </div>
            </div>
          )
        })}
      </div>

      <div className="verification-table-card">

        <div className="verification-table-heading">
          <div>
            <h3>Verification Records</h3>
            <p>Business data quality overview</p>
          </div>

          <button className="verification-filter" type="button">
            <Search size={16} />
            Review Records
          </button>
        </div>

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
              {verificationRecords.map((record) => (
                <tr key={record.name}>
                  <td>{record.name}</td>
                  <td>{record.source}</td>
                  <td>{record.website}</td>
                  <td>{record.phone}</td>
                  <td>
                    <span
                      className={`verification-status ${
                        record.status === 'Verified'
                          ? 'verified'
                          : record.status === 'Pending'
                            ? 'pending'
                            : 'issue'
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="verification-action"
                      type="button"
                      title="View record"
                    >
                      <ExternalLink size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <p className="verification-note">
        Note: Sample frontend data for demonstration.
        Actual source verification will be implemented
        during backend integration.
      </p>

    </div>
  )
}
