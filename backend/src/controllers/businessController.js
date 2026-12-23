
const db = require('../config/db')

// Get all businesses
const getAllBusinesses = async (req, res) => {
  try {
    const [businesses] = await db.query(
      'SELECT * FROM businesses ORDER BY created_at DESC'
    )

    res.status(200).json({
      success: true,
      count: businesses.length,
      data: businesses
    })
  } catch (error) {
    console.error('Get Businesses Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to retrieve businesses'
    })
  }
}

// Get business by ID
const getBusinessById = async (req, res) => {
  try {
    const { id } = req.params

    const [businesses] = await db.query(
      'SELECT * FROM businesses WHERE business_id = ?',
      [id]
    )

    if (businesses.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Business not found'
      })
    }

    res.status(200).json({
      success: true,
      data: businesses[0]
    })
  } catch (error) {
    console.error('Get Business By ID Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to retrieve business'
    })
  }
}

// Search businesses by name
const searchBusinesses = async (req, res) => {
  try {
    const { name } = req.query

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Business name is required'
      })
    }

    const searchTerm = `%${name.trim()}%`

    const [businesses] = await db.query(
      `SELECT * FROM businesses
       WHERE business_name LIKE ?
       ORDER BY created_at DESC`,
      [searchTerm]
    )

    res.status(200).json({
      success: true,
      count: businesses.length,
      data: businesses
    })
  } catch (error) {
    console.error('Search Businesses Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to search businesses'
    })
  }
}

// Filter businesses by city and category
const filterBusinesses = async (req, res) => {
  try {
    const { city, category } = req.query

    let query = 'SELECT * FROM businesses WHERE 1=1'
    const values = []

    if (city) {
      query += ' AND city LIKE ?'
      values.push(`%${city.trim()}%`)
    }

    if (category) {
      query += ' AND category LIKE ?'
      values.push(`%${category.trim()}%`)
    }

    query += ' ORDER BY created_at DESC'

    const [businesses] = await db.query(query, values)

    res.status(200).json({
      success: true,
      count: businesses.length,
      data: businesses
    })
  } catch (error) {
    console.error('Filter Businesses Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to filter businesses'
    })
  }
}



// Export controllers
module.exports = {
  getAllBusinesses,
  getBusinessById,
  searchBusinesses,
  filterBusinesses
}