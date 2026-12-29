
const db = require('../config/db')

// Get all businesses

const getAllBusinesses = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1)
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    )

    const offset = (page - 1) * limit

    const [businesses] = await db.query(
      `SELECT * FROM businesses
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    )

    const [countResult] = await db.query(
      'SELECT COUNT(*) AS total FROM businesses'
    )

    const total = countResult[0].total
    const totalPages = Math.ceil(total / limit)

    res.status(200).json({
      success: true,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      },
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

    if (typeof name !== 'string' || !name.trim()) {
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
      if (typeof city !== 'string' || !city.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Invalid city filter'
        })
      }

      query += ' AND city LIKE ?'
      values.push(`%${city.trim()}%`)
    }

    if (category) {
      if (typeof category !== 'string' || !category.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Invalid category filter'
        })
      }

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

// Add new business with validation
const addBusiness = async (req, res) => {
  try {
    const {
      business_name,
      category,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      phone
    } = req.body || {}

    // Business name validation
    if (
      typeof business_name !== 'string' ||
      !business_name.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Valid business name is required'
      })
    }

    // Category validation
    if (
      typeof category !== 'string' ||
      !category.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Valid business category is required'
      })
    }

    // Website validation
    if (website !== undefined && website !== null && website !== '') {
      if (typeof website !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'Website must be a valid URL'
        })
      }

      try {
        const websiteUrl = new URL(website)

        if (!['http:', 'https:'].includes(websiteUrl.protocol)) {
          throw new Error('Invalid protocol')
        }
      } catch {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid website URL'
        })
      }
    }

    // Insert business into database
    const [result] = await db.query(
      `INSERT INTO businesses
      (business_name, category, address, city, state, country,
       postal_code, website, phone, verification_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        business_name.trim(),
        category.trim(),
        address || null,
        city || null,
        state || null,
        country || null,
        postal_code || null,
        website || null,
        phone || null,
        'Pending'
      ]
    )

    res.status(201).json({
      success: true,
      message: 'Business added successfully',
      business_id: result.insertId
    })
  } catch (error) {
    console.error('Add Business Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to add business'
    })
  }
}

// Update business
const updateBusiness = async (req, res) => {
  try {
    const { id } = req.params

    const {
      business_name,
      category,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      phone
    } = req.body || {}

    const [existingBusiness] = await db.query(
      'SELECT * FROM businesses WHERE business_id = ?',
      [id]
    )

    if (existingBusiness.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Business not found'
      })
    }

    const current = existingBusiness[0]

    // Validate provided fields
    if (
      business_name !== undefined &&
      (typeof business_name !== 'string' || !business_name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Business name cannot be empty'
      })
    }

    if (
      category !== undefined &&
      (typeof category !== 'string' || !category.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Business category cannot be empty'
      })
    }

    if (website !== undefined && website !== null && website !== '') {
      if (typeof website !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'Website must be a valid URL'
        })
      }

      try {
        const websiteUrl = new URL(website)

        if (!['http:', 'https:'].includes(websiteUrl.protocol)) {
          throw new Error('Invalid protocol')
        }
      } catch {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid website URL'
        })
      }
    }

    await db.query(
      `UPDATE businesses SET
        business_name = ?,
        category = ?,
        address = ?,
        city = ?,
        state = ?,
        country = ?,
        postal_code = ?,
        website = ?,
        phone = ?
      WHERE business_id = ?`,
      [
        business_name !== undefined ? business_name.trim() : current.business_name,
        category !== undefined ? category.trim() : current.category,
        address !== undefined ? address : current.address,
        city !== undefined ? city : current.city,
        state !== undefined ? state : current.state,
        country !== undefined ? country : current.country,
        postal_code !== undefined ? postal_code : current.postal_code,
        website !== undefined ? website : current.website,
        phone !== undefined ? phone : current.phone,
        id
      ]
    )

    res.status(200).json({
      success: true,
      message: 'Business updated successfully',
      business_id: id
    })
  } catch (error) {
    console.error('Update Business Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to update business'
    })
  }
}

// Delete business
const deleteBusiness = async (req, res) => {
  try {
    const { id } = req.params

    const [result] = await db.query(
      'DELETE FROM businesses WHERE business_id = ?',
      [id]
    )

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Business not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Business deleted successfully',
      business_id: id
    })
  } catch (error) {
    console.error('Delete Business Error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to delete business'
    })
  }
}

// Export controllers
module.exports = {
  getAllBusinesses,
  getBusinessById,
  searchBusinesses,
  filterBusinesses,
  addBusiness,
  updateBusiness,
  deleteBusiness
}
