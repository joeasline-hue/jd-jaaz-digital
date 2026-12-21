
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

export default function DataSources() {
  return (
    <div className="data-sources-page">

      {/* Header */}
      <div className="data-sources-header">
        <div>
          <h1>Data Sources</h1>
          <p>
            Manage research sources and monitor their integration status.
          </p>
        </div>

        <div className="data-sources-header-icon">
          <Database size={23} />
        </div>
      </div>

      {/* Overview */}
      <div className="source-overview">

        <div className="source-overview-card">
          <Database size={21} />
          <div>
            <span>Total Sources</span>
            <h2>{dataSources.length}</h2>
          </div>
        </div>

        <div className="source-overview-card">
          <Plug size={21} />
          <div>
            <span>Connected Sources</span>
            <h2>0</h2>
          </div>
        </div>

        <div className="source-overview-card">
          <ShieldCheck size={21} />
          <div>
            <span>Pending Integration</span>
            <h2>{dataSources.length}</h2>
          </div>
        </div>

      </div>

      {/* Source List */}
      <section className="sources-section">

        <div className="sources-section-heading">
          <div>
            <h2>Available Data Sources</h2>
            <p>
              Research platforms planned for JD Digital integration.
            </p>
          </div>

          <span className="source-count">
            {dataSources.length} Sources
          </span>
        </div>

        <div className="sources-grid">

          {dataSources.map((source) => {
            const Icon = source.icon

            return (
              <div className="source-card" key={source.id}>

                <div className="source-card-header">

                  <div className="source-icon">
                    <Icon size={23} />
                  </div>

                  <span className="source-status">
                    {source.status}
                  </span>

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
                    {source.information.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                </div>

                <div className="source-card-footer">
                  <span>Integration pending</span>
                </div>

              </div>
            )
          })}

        </div>
      </section>

      {/* Information */}
      <div className="source-info-note">
        <ShieldCheck size={20} />

        <div>
          <strong>Integration Status</strong>
          <p>
            No external data sources are currently connected to this
            application. API and MCP integrations will be implemented
            during backend development.
          </p>
        </div>
      </div>

    </div>
  )
}
