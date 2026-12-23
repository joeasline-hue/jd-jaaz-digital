
const express = require('express')
const router = express.Router()

const {
  getAllBusinesses,
  getBusinessById,
  searchBusinesses,
  filterBusinesses
} = require('../controllers/businessController')

router.get('/', getAllBusinesses)
router.get('/search', searchBusinesses)
router.get('/filter', filterBusinesses)
router.get('/:id', getBusinessById)

module.exports = router
