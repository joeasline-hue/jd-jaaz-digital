
import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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
    <motion.div
      className="business-research-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >

      {/* Page Header */}
      <motion.div
        className="research-page-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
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
      </motion.div>

      {/* Research Form Card */}
      <motion.section
        className="research-card"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12 }}
      >

        <div className="research-card-header">
          <motion.div
            className="research-card-icon"
            whileHover={{ scale: 1.08, rotate: -4 }}
          >
            <Search size={21} />
          </motion.div>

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
            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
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

              <AnimatePresence>
                {errors.location && (
                  <motion.span
                    className="field-error"
                    initial={{ opacity: 0, height: 0, y: -5 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {errors.location}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Business Category */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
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

              <AnimatePresence>
                {errors.category && (
                  <motion.span
                    className="field-error"
                    initial={{ opacity: 0, height: 0, y: -5 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {errors.category}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Maximum Results */}
            <motion.div
              className="form-group"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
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
            </motion.div>

          </div>

          {/* Information */}
          <motion.div
            className="research-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <Info size={16} />
            <p>
              Only publicly available business information will be considered
              when live research integration is enabled.
            </p>
          </motion.div>

          {/* Actions */}
          <div className="research-form-footer">
            <span className="required-note">
              <span className="required-star">*</span> Required fields
            </span>

            <motion.button
              type="submit"
              className="research-submit-btn"
              disabled={isLoading}
              whileHover={!isLoading ? { scale: 1.025, y: -2 } : {}}
              whileTap={!isLoading ? { scale: 0.97 } : {}}
              transition={{ duration: 0.18 }}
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
            </motion.button>
          </div>

          {/* Success */}
          <AnimatePresence>
            {success && (
              <motion.div
                className="research-success"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <CheckCircle2 size={18} />
                <span>{success}</span>
              </motion.div>
            )}
          </AnimatePresence>

        </form>
      </motion.section>

      {/* Results */}
      <motion.div
        className="research-results-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3 }}
      >
        <div className="results-heading">
          <div>
            <h2>Research Results</h2>
            <p>Businesses collected from your research requests.</p>
          </div>
        </div>

        <ResearchResults businesses={businesses} />
      </motion.div>

      {/* Demo Notice */}
      <motion.div
        className="research-demo-note"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Info size={14} />
        Frontend demo mode: research requests are simulated. Live business
        collection will be connected during backend integration.
      </motion.div>

    </motion.div>
  )
}
