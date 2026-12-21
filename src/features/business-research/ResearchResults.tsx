
import { useMemo, useState } from 'react'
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

  // Search, Filter and Sort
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

  // Pagination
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
    <section className="research-results">

      {/* Heading */}
      <div className="results-heading">
        <div>
          <h2>Research Results</h2>
          <p>Collected business information and verification status.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="results-stats">
        <div className="result-card">
          <Building2 size={20} />
          <h3>{totalBusinesses}</h3>
          <p>Total Businesses</p>
        </div>

        <div className="result-card">
          <ShieldCheck size={20} />
          <h3>{verifiedCount}</h3>
          <p>Verified Records</p>
        </div>

        <div className="result-card">
          <Clock size={20} />
          <h3>{pendingCount}</h3>
          <p>Pending Verification</p>
        </div>
      </div>

      {/* Search, Filter and Sort */}
      <div className="results-toolbar">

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

      </div>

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
            {currentBusinesses.length > 0 ? (
              currentBusinesses.map((business) => (
                <tr key={business.id}>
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
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="empty-results">
                  {businesses.length === 0
                    ? 'No businesses collected yet. Start your research to see results.'
                    : 'No matching businesses found.'}
                </td>
              </tr>
            )}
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

          <button
            type="button"
            className="pagination-button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((page) => page - 1)}
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          <span className="page-number">
            {safePage} / {Math.max(totalPages, 1)}
          </span>

          <button
            type="button"
            className="pagination-button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
          >
            Next
            <ChevronRight size={18} />
          </button>

        </div>
      </div>

    </section>
  )
}
