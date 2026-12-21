
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  ShieldCheck,
  Clock,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from 'lucide-react'

import type { Business } from '../../types/business'

interface ResearchResultsProps {
  businesses: Business[]
}

const resultContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
}

const resultAnimation = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35 },
  },
}

function ResultNumber({ value }: { value: number }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {value.toLocaleString('en-IN')}
    </motion.span>
  )
}

export default function ResearchResults({
  businesses,
}: ResearchResultsProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('az')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const totalBusinesses = businesses.length

  const verifiedCount = businesses.filter(
    (business) => business.status === 'Verified'
  ).length

  const pendingCount = businesses.filter(
    (business) => business.status === 'Pending'
  ).length

  const filteredBusinesses = useMemo(() => {
    const filtered = businesses.filter((business) => {
      const matchesSearch =
        business.name.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus =
        statusFilter === 'All' || business.status === statusFilter

      return matchesSearch && matchesStatus
    })

    return [...filtered].sort((a, b) => {
      if (sortOrder === 'az') {
        return a.name.localeCompare(b.name)
      }

      if (sortOrder === 'za') {
        return b.name.localeCompare(a.name)
      }

      return a.status.localeCompare(b.status)
    })
  }, [businesses, searchTerm, statusFilter, sortOrder])

  const totalPages = Math.ceil(filteredBusinesses.length / pageSize)

  const safePage = Math.min(currentPage, Math.max(totalPages, 1))

  const startIndex = (safePage - 1) * pageSize

  const endIndex = Math.min(
    startIndex + pageSize,
    filteredBusinesses.length
  )

  const currentBusinesses = filteredBusinesses.slice(
    startIndex,
    endIndex
  )

  return (
    <motion.section
      className="research-results"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >

      {/* Heading */}
      <div className="results-heading">
        <div>
          <h2>Research Results</h2>
          <p>Collected business information and verification status.</p>
        </div>
      </div>

      {/* Statistics */}
      <motion.div
        className="results-stats"
        variants={resultContainer}
        initial="hidden"
        animate="visible"
      >
        {[
          {
            label: 'Total Businesses',
            value: totalBusinesses,
            icon: Building2,
            color: 'orange',
          },
          {
            label: 'Verified Records',
            value: verifiedCount,
            icon: ShieldCheck,
            color: 'teal',
          },
          {
            label: 'Pending Verification',
            value: pendingCount,
            icon: Clock,
            color: 'amber',
          },
        ].map((item) => {
          const Icon = item.icon

          return (
            <motion.div
              className="result-card"
              key={item.label}
              variants={resultAnimation}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <Icon size={20} />
              <h3>
                <ResultNumber value={item.value} />
              </h3>
              <p>{item.label}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Search, Filter and Sort */}
      <motion.div
        className="results-toolbar"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >

        <div className="results-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search business name..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
          />
        </div>

        <div className="results-filter">
          <Filter size={18} />

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="All">All Status</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Unverified">Unverified</option>
          </select>
        </div>

        <div className="results-sort">
          <ArrowUpDown size={18} />

          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="az">Name: A–Z</option>
            <option value="za">Name: Z–A</option>
            <option value="status">Status</option>
          </select>
        </div>

      </motion.div>

      {/* Results Table */}
      <div className="results-table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th>Business Name</th>
              <th>Category</th>
              <th>Website</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence mode="wait">
              {currentBusinesses.length > 0 ? (
                <motion.tr
                  key={currentBusinesses.map((business) => business.id).join('-')}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <td colSpan={5} style={{ padding: 0 }}>
                    <table className="results-table">
                      <tbody>
                        {currentBusinesses.map((business, index) => (
                          <motion.tr
                            key={business.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.3,
                              delay: index * 0.06,
                            }}
                          >
                            <td>{business.name}</td>
                            <td>{business.category}</td>
                            <td>{business.website || 'Not Available'}</td>
                            <td>{business.phone || 'Not Available'}</td>
                            <td>
                              <span
                                className={`status ${business.status.toLowerCase()}`}
                              >
                                {business.status}
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </td>
                </motion.tr>
              ) : (
                <motion.tr
                  key="empty-results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <td colSpan={5} className="empty-results">
                    {businesses.length === 0
                      ? 'No businesses collected yet. Start your research to see results.'
                      : 'No matching businesses found.'}
                  </td>
                </motion.tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="results-pagination">

        <div className="pagination-info">
          Showing {filteredBusinesses.length > 0 ? startIndex + 1 : 0}
          {' '}-{' '}
          {endIndex} of {filteredBusinesses.length} businesses
        </div>

        <div className="pagination-controls">

          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setCurrentPage(1)
            }}
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
          </select>

          <motion.button
            type="button"
            className="pagination-button"
            disabled={safePage <= 1}
            whileHover={safePage > 1 ? { scale: 1.04 } : {}}
            whileTap={safePage > 1 ? { scale: 0.96 } : {}}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          >
            <ChevronLeft size={18} />
            Previous
          </motion.button>

          <span className="page-number">
            {safePage} / {Math.max(totalPages, 1)}
          </span>

          <motion.button
            type="button"
            className="pagination-button"
            disabled={safePage >= totalPages}
            whileHover={safePage < totalPages ? { scale: 1.04 } : {}}
            whileTap={safePage < totalPages ? { scale: 0.96 } : {}}
            onClick={() => setCurrentPage((page) => page + 1)}
          >
            Next
            <ChevronRight size={18} />
          </motion.button>

        </div>
      </div>

    </motion.section>
  )
}
