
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

export default function AIAnalysis() {
  return (
    <div className="ai-analysis-page">

      <div className="page-heading">
        <div>
          <h2>AI Research & Analysis</h2>
          <p>
            Analyse business information and identify
            opportunities for JD Digital.
          </p>
        </div>
      </div>

      <div className="ai-analysis-overview">
        <div className="ai-overview-icon">
          <BrainCircuit size={28} />
        </div>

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
      </div>

      <div className="ai-analysis-grid">
        {analysisCards.map((card) => {
          const Icon = card.icon

          return (
            <div className="ai-analysis-card" key={card.title}>
              <div className="ai-card-icon">
                <Icon size={22} />
              </div>

              <h3>{card.title}</h3>

              <p>{card.description}</p>

              <span className="ai-card-status">
                {card.status}
              </span>
            </div>
          )
        })}
      </div>

    </div>
  )
}
