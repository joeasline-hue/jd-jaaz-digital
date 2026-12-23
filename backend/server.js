
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const businessRoutes = require('./src/routes/businessRoutes')

const app = express()

app.use(cors())
app.use(express.json())

// Home API
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'JD Digital Intel Engine Backend is running!'
  })
})

// Health API
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'OK',
    message: 'Backend API is healthy'
  })
})

// Business API
app.use('/api/businesses', businessRoutes)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`JD Digital Backend running on port ${PORT}`)
})
