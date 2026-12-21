
import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Search,
  MapPin,
  Building2,
  Database,
  Sparkles,
  Info,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react'

import type { Business } from '../../types/business'
import ResearchResults from './ResearchResults'
import './business-research.css'

export default function BusinessResearch() {
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState('')
  const [limit, setLimit] = useState('10')

  const [businesses] = useState<Business[]>([])

  const [errors, setErrors] = useState({
    location: '',
    category: '',
  })

  const [success, setSuccess] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (isLoading) return

    const newErrors = {
      location: location.trim()
        ? ''
        : 'Business location is required.',
      category: category.trim()
        ? ''
        : 'Business category is required.',
    }

    setErrors(newErrors)
    setSuccess('')

    if (newErrors.location || newErrors.category) return

    setIsLoading(true)

    // Frontend demo loading only
    setTimeout(() => {
      setIsLoading(false)
      setSuccess(
        `Research request created for ${category} in ${location}. Maximum results: ${limit}.`
      )
    }, 1000)
  }

  return (
    <div className="business-research-page">

      {/* Page Header */}
      <div className="research-page-header">
        <div>
          <div className="research-eyebrow">
            <Sparkles size={14} />
            LEAD INTELLIGENCE
          </div>

          <h1>Business Research</h1>

          <p>
            Discover businesses and collect publicly available business information.
          </p>
        </div>
      </div>

      {/* Research Form Card */}
      <section className="research-card">

        <div className="research-card-header">
          <div className="research-card-icon">
            <Search size={21} />
          </div>

          <div>
            <h2>Start New Research</h2>
            <p>Enter your search criteria to create a research request.</p>
          </div>
        </div>

        <div className="research-divider" />

        <form
          className="research-form"
          onSubmit={handleSearch}
          noValidate
        >

          <div className="research-form-grid">

            {/* Business Location */}
            <div className="form-group">
              <label htmlFor="business-location">
                Business Location
                <span className="required-star">*</span>
              </label>

              <div className={`form-input ${errors.location ? 'input-error' : ''}`}>
                <MapPin size={17} />

                <input
                  id="business-location"
                  type="text"
                  placeholder="Example: Chennai, Tamil Nadu"
                  value={location}
                  disabled={isLoading}
                  onChange={(e) => {
                    setLocation(e.target.value)
                    setErrors((prev) => ({ ...prev, location: '' }))
                    setSuccess('')
                  }}
                />
              </div>

              {errors.location && (
                <span className="field-error">{errors.location}</span>
              )}
            </div>

            {/* Business Category */}
            <div className="form-group">
              <label htmlFor="business-category">
                Business Category
                <span className="required-star">*</span>
              </label>

              <div className={`form-input ${errors.category ? 'input-error' : ''}`}>
                <Building2 size={17} />

                <input
                  id="business-category"
                  type="text"
                  placeholder="Example: Digital Marketing Agencies"
                  value={category}
                  disabled={isLoading}
                  onChange={(e) => {
                    setCategory(e.target.value)
                    setErrors((prev) => ({ ...prev, category: '' }))
                    setSuccess('')
                  }}
                />
              </div>

              {errors.category && (
                <span className="field-error">{errors.category}</span>
              )}
            </div>

            {/* Maximum Results */}
            <div className="form-group">
              <label htmlFor="maximum-results">
                Maximum Results
                <span className="required-star">*</span>
              </label>

              <div className="form-input">
                <Database size={17} />

                <select
                  id="maximum-results"
                  value={limit}
                  disabled={isLoading}
                  onChange={(e) => setLimit(e.target.value)}
                >
                  <option value="10">10 Businesses</option>
                  <option value="25">25 Businesses</option>
                  <option value="50">50 Businesses</option>
                </select>
              </div>

              <span className="field-hint">
                Select the maximum number of businesses.
              </span>
            </div>

          </div>

          {/* Information */}
          <div className="research-info">
            <Info size={16} />
            <p>
              Only publicly available business information will be considered
              when live research integration is enabled.
            </p>
          </div>

          {/* Actions */}
          <div className="research-form-footer">
            <span className="required-note">
              <span className="required-star">*</span> Required fields
            </span>

            <button
              type="submit"
              className="research-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <LoaderCircle size={17} className="research-spinner" />
                  Creating Request...
                </>
              ) : (
                <>
                  <Search size={17} />
                  Start Research
                </>
              )}
            </button>
          </div>

          {/* Success */}
          {success && (
            <div className="research-success">
              <CheckCircle2 size={18} />
              <span>{success}</span>
            </div>
          )}

        </form>
      </section>

      {/* Results */}
      <div className="research-results-section">
        <div className="results-heading">
          <div>
            <h2>Research Results</h2>
            <p>Businesses collected from your research requests.</p>
          </div>
        </div>

        <ResearchResults businesses={businesses} />
      </div>

      <div className="research-demo-note">
        <Info size={14} />
        Frontend demo mode: research requests are simulated. Live business
        collection will be connected during backend integration.
      </div>

    </div>
  )
}
