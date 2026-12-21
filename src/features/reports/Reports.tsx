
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

export default function Reports() {
  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h1>Reports & Exports</h1>
          <p>Generate business research reports and manage exports.</p>
        </div>
      </div>

      <div className="report-stats">
        {reportStats.map((item) => {
          const Icon = item.icon

          return (
            <div className="report-stat-card" key={item.title}>
              <Icon size={21} />
              <div>
                <span>{item.title}</span>
                <h2>{item.value}</h2>
              </div>
            </div>
          )
        })}
      </div>

      <section className="report-section">
        <div className="report-section-heading">
          <div>
            <h2>Available Report Types</h2>
            <p>Choose the report you want to generate.</p>
          </div>
        </div>

        <div className="report-grid">
          {reportTypes.map((report) => {
            const Icon = report.icon

            return (
              <div className="report-card" key={report.title}>
                <div className="report-card-icon">
                  <Icon size={24} />
                </div>

                <h3>{report.title}</h3>
                <p>{report.description}</p>

                <div className="report-card-footer">
                  <span>{report.format}</span>
                  <button type="button" disabled>
                    <Download size={16} />
                    Export
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <div className="report-note">
        <FileText size={20} />
        <div>
          <strong>Export functionality is pending</strong>
          <p>
            Report previews use sample data. Actual Excel and PDF
            generation will be implemented during backend development.
          </p>
        </div>
      </div>
    </div>
  )
}
