
const express = require('express')
const router = express.Router()

const {
  getAllBusinesses,
  getBusinessById,
  searchBusinesses,
  filterBusinesses,
  addBusiness
} = require('../controllers/businessController')

// Get all businesses
router.get('/', getAllBusinesses)

// Search businesses
router.get('/search', searchBusinesses)

// Filter businesses
router.get('/filter', filterBusinesses)

// Add new business
router.post('/', addBusiness)

// Get business by ID
router.get('/:id', getBusinessById)

module.exports = router
