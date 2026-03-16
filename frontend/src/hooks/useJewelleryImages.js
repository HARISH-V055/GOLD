import { useEffect, useState } from 'react'

/**
 * Hook to manage jewellery images with filtering
 * Usage:
 * const { images, loading, filterByCategory, filterByMetal, getFiltered } = useJewelleryImages()
 */
export const useJewelleryImages = () => {
  const [allImages, setAllImages] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadImages = async () => {
      try {
        // Try to load from localStorage first (cached)
        const cached = localStorage.getItem('jewelleryImages')
        if (cached) {
          setAllImages(JSON.parse(cached))
          setLoading(false)
          return
        }

        // Fetch from API endpoint
        const response = await fetch('/api/jewellery-images')
        if (!response.ok) throw new Error('Failed to load images')
        
        const data = await response.json()
        setAllImages(data)
        
        // Cache in localStorage for 24 hours
        localStorage.setItem('jewelleryImages', JSON.stringify(data))
        localStorage.setItem('jewelleryImagesTime', Date.now().toString())
      } catch (err) {
        console.error('Error loading jewellery images:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadImages()
  }, [])

  /**
   * Get all images for a specific category
   * @param {string} category - Category name (e.g., 'Rings', 'Earrings')
   * @returns {array} Images for that category
   */
  const filterByCategory = (category) => {
    if (!allImages) return []
    return allImages.data?.[category] || []
  }

  /**
   * Get all images for a specific metal type
   * @param {string} metal - Metal type (Gold, Silver, Diamond, Platinum)
   * @returns {array} Images of that metal
   */
  const filterByMetal = (metal) => {
    if (!allImages) return []
    const results = []
    Object.values(allImages.data || {}).forEach(category => {
      results.push(...category.filter(img => img.metal === metal))
    })
    return results
  }

  /**
   * Get images by occasion
   * @param {string} occasion - Occasion type (Bridal, Wedding, Party, etc.)
   * @returns {array} Images for that occasion
   */
  const filterByOccasion = (occasion) => {
    if (!allImages) return []
    const results = []
    Object.values(allImages.data || {}).forEach(category => {
      results.push(...category.filter(img => img.occasion === occasion))
    })
    return results
  }

  /**
   * Get images by style
   * @param {string} style - Style type (Traditional, Contemporary, etc.)
   * @returns {array} Images with that style
   */
  const filterByStyle = (style) => {
    if (!allImages) return []
    const results = []
    Object.values(allImages.data || {}).forEach(category => {
      results.push(...category.filter(img => img.style === style))
    })
    return results
  }

  /**
   * Advanced filtering with multiple conditions
   * @param {object} filters - Filter object { category, metal, occasion, style }
   * @returns {array} Filtered images
   */
  const getFiltered = (filters = {}) => {
    if (!allImages) return []
    
    let results = []
    
    if (filters.category) {
      results = filterByCategory(filters.category)
    } else {
      // Get all images if no category specified
      Object.values(allImages.data || {}).forEach(category => {
        results.push(...category)
      })
    }

    // Apply additional filters
    if (filters.metal) {
      results = results.filter(img => img.metal === filters.metal)
    }
    if (filters.occasion) {
      results = results.filter(img => img.occasion === filters.occasion)
    }
    if (filters.style) {
      results = results.filter(img => img.style === filters.style)
    }

    return results
  }

  /**
   * Get all available categories
   * @returns {array} Array of category names
   */
  const getCategories = () => {
    return Object.keys(allImages?.data || {})
  }

  /**
   * Get all images (flattened)
   * @returns {array} All images from all categories
   */
  const getAllImages = () => {
    if (!allImages) return []
    const results = []
    Object.values(allImages.data || {}).forEach(category => {
      results.push(...category)
    })
    return results
  }

  return {
    allImages,
    loading,
    error,
    filterByCategory,
    filterByMetal,
    filterByOccasion,
    filterByStyle,
    getFiltered,
    getCategories,
    getAllImages
  }
}
