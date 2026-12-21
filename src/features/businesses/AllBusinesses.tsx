
import { useMemo, useState } from 'react'
import {
  Search,
  Filter,
  Building2,
  Globe,
  Phone,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react'

import type { Business } from '../../types/business'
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

export default function AllBusinesses() {
  const [businesses] = useState<Business[]>(demoBusinesses)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('az')

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  // Search, Filter and Sorting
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

  // Pagination
  const totalPages = Math.ceil(filteredBusinesses.length / pageSize)

  const safePage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  )

  const startIndex = (safePage - 1) * pageSize

  const paginatedBusinesses = filteredBusinesses.slice(
    startIndex,
    startIndex + pageSize
  )

  const startRecord =
    filteredBusinesses.length === 0 ? 0 : startIndex + 1

  const endRecord = Math.min(
    startIndex + pageSize,
    filteredBusinesses.length
  )

  // Reset Filters
  const handleReset = () => {
    setSearchTerm('')
    setStatusFilter('All')
    setSortOrder('az')
    setCurrentPage(1)
    setPageSize(10)
  }

  return (
    <div className="all-businesses-page">

      {/* Page Heading */}
      <div className="page-heading">
        <h1>All Businesses</h1>
        <p>View and manage all collected business records.</p>
      </div>

      {/* Statistics */}
      <div className="results-stats">
        <div className="result-card">
          <Building2 size={20} />
          <span>Total Businesses</span>
          <strong>{businesses.length}</strong>
        </div>

        <div className="result-card">
          <span>Verified</span>
          <strong>
            {businesses.filter((b) => b.status === 'Verified').length}
          </strong>
        </div>

        <div className="result-card">
          <span>Pending</span>
          <strong>
            {businesses.filter((b) => b.status === 'Pending').length}
          </strong>
        </div>
      </div>

      {/* Toolbar */}
      <div className="results-toolbar">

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

        <button
          type="button"
          className="reset-button"
          onClick={handleReset}
        >
          <RotateCcw size={16} />
          Reset
        </button>

      </div>

      {/* Business Table */}
      <div className="results-table-wrapper">
        <table className="results-table">

          <thead>
            <tr>
              <th>Business Name</th>
              <th>Category</th>
              <th>Location</th>
              <th>Website</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {paginatedBusinesses.length > 0 ? (
              paginatedBusinesses.map((business) => (
                <tr key={business.id}>

                  <td>
                    <strong>{business.name}</strong>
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
                    <span
                      className={`status ${business.status.toLowerCase()}`}
                    >
                      {business.status}
                    </span>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="empty-results">
                  No businesses found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* Pagination Information */}
      <div className="business-pagination">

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

          <button
            type="button"
            className="pagination-button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage(safePage - 1)}
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <span className="page-number">
            {safePage} / {Math.max(totalPages, 1)}
          </span>

          <button
            type="button"
            className="pagination-button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage(safePage + 1)}
          >
            Next
            <ChevronRight size={16} />
          </button>

        </div>

      </div>

    </div>
  )
}
