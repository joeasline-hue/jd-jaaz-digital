import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Filter,
  Building2,
  ShieldCheck,
  Globe,
  Phone,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ExternalLink,
} from 'lucide-react'

import type { Business } from '../../types/business'
import Button from '../../components/common/button/Button'
import './all-businesses.css'

const demoBusinesses: Business[] = [
  {
    id: 1,
    name: 'ABC Digital Solutions',
    category: 'Digital Marketing',
    website: 'https://example.com',
    phone: '+91 98765 43210',
    city: 'Tiruchirappalli',
    status: 'Verified',
    source: 'Google Maps',
  },
  {
    id: 2,
    name: 'Creative Web Studio',
    category: 'Web Development',
    website: 'https://example.com',
    phone: '+91 98765 12345',
    city: 'Chennai',
    status: 'Pending',
    source: 'Google Maps',
  },
  {
    id: 3,
    name: 'Bright Media Agency',
    category: 'Advertising Agency',
    website: 'Not Available',
    phone: '+91 91234 56789',
    city: 'Coimbatore',
    status: 'Unverified',
    source: 'Manual Research',
  },
]

const containerAnimation = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09 },
  },
}

const itemAnimation = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
}

export default function AllBusinesses() {
  const navigate = useNavigate()

  const [businesses] = useState<Business[]>(demoBusinesses)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('az')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const verifiedCount = businesses.filter(
    (b) => b.status === 'Verified',
  ).length

  const pendingCount = businesses.filter(
    (b) => b.status === 'Pending',
  ).length

  const filteredBusinesses = useMemo(() => {
    let result = businesses.filter((business) => {
      const search = searchTerm.toLowerCase().trim()

      const matchesSearch =
        business.name.toLowerCase().includes(search) ||
        business.category.toLowerCase().includes(search) ||
        (business.city || '').toLowerCase().includes(search)

      const matchesStatus =
        statusFilter === 'All' ||
        business.status === statusFilter

      return matchesSearch && matchesStatus
    })

    result = [...result].sort((a, b) => {
      if (sortOrder === 'az') {
        return a.name.localeCompare(b.name)
      }

      if (sortOrder === 'za') {
        return b.name.localeCompare(a.name)
      }

      return 0
    })

    return result
  }, [businesses, searchTerm, statusFilter, sortOrder])

  const totalPages = Math.ceil(filteredBusinesses.length / pageSize)

  const safePage = Math.min(
    currentPage,
    Math.max(totalPages, 1),
  )

  const startIndex = (safePage - 1) * pageSize

  const paginatedBusinesses = filteredBusinesses.slice(
    startIndex,
    startIndex + pageSize,
  )

  const startRecord =
    filteredBusinesses.length === 0 ? 0 : startIndex + 1

  const endRecord = Math.min(
    startIndex + pageSize,
    filteredBusinesses.length,
  )

  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('All')
    setSortOrder('az')
    setCurrentPage(1)
    setPageSize(10)
  }

  const openBusinessProfile = (business: Business) => {
    navigate('/business-profiles', {
      state: { business },
    })
  }

  return (
    <motion.div
      className="all-businesses-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page Heading */}
      <motion.div
        className="page-heading"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <h1>All Businesses</h1>
        <p>View and manage all collected business records.</p>
      </motion.div>

      {/* Statistics */}
      <motion.div
        className="results-stats"
        variants={containerAnimation}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="result-card"
          variants={itemAnimation}
          whileHover={{ y: -5 }}
        >
          <Building2 size={20} />
          <span>Total Businesses</span>
          <strong>{businesses.length}</strong>
        </motion.div>

        <motion.div
          className="result-card"
          variants={itemAnimation}
          whileHover={{ y: -5 }}
        >
          <ShieldCheck size={20} />
          <span>Verified</span>
          <strong>{verifiedCount}</strong>
        </motion.div>

        <motion.div
          className="result-card"
          variants={itemAnimation}
          whileHover={{ y: -5 }}
        >
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </motion.div>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        className="results-toolbar"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="results-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search business name, category or city..."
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

        <select
          className="results-sort"
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value)
            setCurrentPage(1)
          }}
        >
          <option value="az">Name: A to Z</option>
          <option value="za">Name: Z to A</option>
        </select>

        <Button
          type="button"
          variant="secondary"
          className="reset-button"
          onClick={handleReset}
        >
          <RotateCcw size={16} />
          Reset
        </Button>
      </motion.div>

      {/* Business Table */}
      <motion.div
        className="results-table-wrapper"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
      >
        <table className="results-table">
          <thead>
            <tr>
              <th>Business Name</th>
              <th>Category</th>
              <th>Location</th>
              <th>Website</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Profile</th>
            </tr>
          </thead>

          <tbody>
            <AnimatePresence mode="wait">
              {paginatedBusinesses.length > 0 ? (
                paginatedBusinesses.map((business, index) => (
                  <motion.tr
                    key={business.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.06,
                    }}
                  >
                    <td>
                      <Button
                        type="button"
                        variant="secondary"
                        className="business-profile-link"
                        onClick={() => openBusinessProfile(business)}
                      >
                        {business.name}
                        <ExternalLink size={13} />
                      </Button>
                    </td>

                    <td>{business.category}</td>

                    <td>{business.city || 'Not Available'}</td>

                    <td>
                      <Globe size={14} />
                      {business.website}
                    </td>

                    <td>
                      <Phone size={14} />
                      {business.phone}
                    </td>

                    <td>
                      <motion.span
                        className={`status ${business.status.toLowerCase()}`}
                        whileHover={{ scale: 1.06 }}
                      >
                        {business.status}
                      </motion.span>
                    </td>

                    <td>
                      <Button
                        type="button"
                        variant="secondary"
                        className="view-profile-btn"
                        onClick={() => openBusinessProfile(business)}
                      >
                        View Profile
                      </Button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <motion.tr
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <td colSpan={7} className="empty-results">
                    No businesses found.
                  </td>
                </motion.tr>
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </motion.div>

      {/* Pagination */}
      <motion.div
        className="business-pagination"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="pagination-info">
          Showing <strong>{startRecord}-{endRecord}</strong> of{' '}
          <strong>{filteredBusinesses.length}</strong> businesses
        </div>

        <div className="pagination-actions">
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setCurrentPage(1)
            }}
          >
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
          </select>

          <Button
            type="button"
            variant="secondary"
            className="pagination-button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
          >
            <ChevronLeft size={16} />
            Previous
          </Button>

          <span className="page-number">
            {safePage} / {Math.max(totalPages, 1)}
          </span>

          <Button
            type="button"
            variant="secondary"
            className="pagination-button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage(safePage + 1)}
          >
            Next
            <ChevronRight size={16} />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}