import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const router = express.Router()

// Load jewellery images data
let imageData = null

const loadImageData = () => {
  if (!imageData) {
    try {
      const dataPath = path.join(__dirname, '../data/jewellery-images.json')
      const rawData = fs.readFileSync(dataPath, 'utf8')
      imageData = JSON.parse(rawData)
    } catch (err) {
      console.error('Error loading jewellery images:', err)
      return null
    }
  }
  return imageData
}

/**
 * GET /api/jewellery-images
 * Returns all jewellery images with metadata
 */
router.get('/', (req, res) => {
  try {
    const data = loadImageData()
    if (!data) {
      return res.status(404).json({ error: 'Image data not found' })
    }
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

/**
 * GET /api/jewellery-images/category/:category
 * Returns images for a specific category
 * Example: /api/jewellery-images/category/Rings
 */
router.get('/category/:category', (req, res) => {
  try {
    const data = loadImageData()
    if (!data) {
      return res.status(404).json({ error: 'Image data not found' })
    }

    const category = req.params.category
    const images = data.data[category]

    if (!images) {
      return res.status(404).json({ error: `Category '${category}' not found` })
    }

    res.json({
      category,
      count: images.length,
      images
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

/**
 * GET /api/jewellery-images/metal/:metal
 * Returns images for a specific metal type
 * Example: /api/jewellery-images/metal/Gold
 */
router.get('/metal/:metal', (req, res) => {
  try {
    const data = loadImageData()
    if (!data) {
      return res.status(404).json({ error: 'Image data not found' })
    }

    const metal = req.params.metal
    const images = []

    Object.values(data.data).forEach(category => {
      images.push(...category.filter(img => img.metal === metal))
    })

    res.json({
      metal,
      count: images.length,
      images
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

/**
 * GET /api/jewellery-images/occasion/:occasion
 * Returns images for a specific occasion
 * Example: /api/jewellery-images/occasion/Bridal
 */
router.get('/occasion/:occasion', (req, res) => {
  try {
    const data = loadImageData()
    if (!data) {
      return res.status(404).json({ error: 'Image data not found' })
    }

    const occasion = req.params.occasion
    const images = []

    Object.values(data.data).forEach(category => {
      images.push(...category.filter(img => img.occasion === occasion))
    })

    res.json({
      occasion,
      count: images.length,
      images
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

/**
 * GET /api/jewellery-images/filter
 * Advanced filtering with query parameters
 * Example: /api/jewellery-images/filter?category=Rings&metal=Gold&occasion=Bridal
 * Query params: category, metal, occasion, style
 */
router.get('/filter', (req, res) => {
  try {
    const data = loadImageData()
    if (!data) {
      return res.status(404).json({ error: 'Image data not found' })
    }

    const { category, metal, occasion, style } = req.query
    let images = []

    // Start with category if specified
    if (category) {
      images = data.data[category] || []
    } else {
      // Get all images if no category specified
      Object.values(data.data).forEach(cat => {
        images.push(...cat)
      })
    }

    // Apply additional filters
    if (metal) {
      images = images.filter(img => img.metal === metal)
    }
    if (occasion) {
      images = images.filter(img => img.occasion === occasion)
    }
    if (style) {
      images = images.filter(img => img.style === style)
    }

    res.json({
      filters: { category, metal, occasion, style },
      count: images.length,
      images
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

/**
 * GET /api/jewellery-images/categories
 * Returns list of all available categories
 */
router.get('/categories', (req, res) => {
  try {
    const data = loadImageData()
    if (!data) {
      return res.status(404).json({ error: 'Image data not found' })
    }

    const categories = Object.keys(data.data)
    res.json({
      categories,
      count: categories.length
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

/**
 * GET /api/jewellery-images/metals
 * Returns list of all available metals
 */
router.get('/metals', (req, res) => {
  try {
    const data = loadImageData()
    if (!data) {
      return res.status(404).json({ error: 'Image data not found' })
    }

    const metals = new Set()
    Object.values(data.data).forEach(category => {
      category.forEach(img => metals.add(img.metal))
    })

    res.json({
      metals: Array.from(metals),
      count: metals.size
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
