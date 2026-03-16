import { useState, useEffect } from 'react'
import { useJewelleryImages } from '../hooks/useJewelleryImages'

/**
 * JewelleryImageGallery Component
 * Displays jewellery images with category and metal filtering
 * 
 * Props:
 * - initialCategory: default category to show
 * - showFilters: boolean to show filter controls
 * - imageSize: 'small' | 'medium' | 'large'
 */
export const JewelleryImageGallery = ({
  initialCategory = 'Rings',
  showFilters = true,
  imageSize = 'medium'
}) => {
  const { filterByCategory, filterByMetal, getFiltered, getCategories, loading } = useJewelleryImages()
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedMetal, setSelectedMetal] = useState('')
  const [selectedOccasion, setSelectedOccasion] = useState('')
  const [images, setImages] = useState([])

  // Update images when filters change
  useEffect(() => {
    const filters = {
      category: selectedCategory || undefined,
      metal: selectedMetal || undefined,
      occasion: selectedOccasion || undefined
    }
    const filtered = getFiltered(filters)
    setImages(filtered)
  }, [selectedCategory, selectedMetal, selectedOccasion, getFiltered])

  const categories = getCategories()
  const metals = ['Gold', 'Silver', 'Diamond', 'Platinum']
  const occasions = ['Bridal', 'Wedding', 'Party', 'Casual', 'Daily Wear', 'Formal']

  const getImageUrl = (img) => {
    switch (imageSize) {
      case 'small':
        return img.imageUrlThumb
      case 'large':
        return img.imageUrl
      default:
        return img.imageUrlSmall
    }
  }

  const getSizeClass = () => {
    switch (imageSize) {
      case 'small':
        return 'w-32 h-32'
      case 'large':
        return 'w-80 h-80'
      default:
        return 'w-64 h-64'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      {showFilters && (
        <div className="bg-white rounded-2xl p-6 space-y-4">
          <h3 className="font-serif text-lg font-semibold text-[#7f1d4a]">Filters</h3>
          
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedCategory === ''
                    ? 'bg-gold-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-gold-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Metal Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Metal Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => setSelectedMetal('')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedMetal === ''
                    ? 'bg-gold-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {metals.map(metal => (
                <button
                  key={metal}
                  onClick={() => setSelectedMetal(metal)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedMetal === metal
                      ? 'bg-gold-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {metal}
                </button>
              ))}
            </div>
          </div>

          {/* Occasion Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Occasion</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button
                onClick={() => setSelectedOccasion('')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedOccasion === ''
                    ? 'bg-gold-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {occasions.map(occasion => (
                <button
                  key={occasion}
                  onClick={() => setSelectedOccasion(occasion)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedOccasion === occasion
                      ? 'bg-gold-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {occasion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Image Gallery */}
      <div>
        <h3 className="font-serif text-lg font-semibold mb-4 text-[#7f1d4a]">
          {images.length > 0 ? `${images.length} Products Found` : 'No Products Found'}
        </h3>
        
        {images.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map(img => (
              <div
                key={img.id}
                className="card-metallic group relative overflow-hidden rounded-3xl"
              >
                {/* Image */}
                <img
                  src={getImageUrl(img)}
                  alt={img.description}
                  className={`${getSizeClass()} w-full h-full object-cover group-hover:scale-110 transition-transform duration-300`}
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="text-white">
                    <p className="font-semibold text-sm">{img.metal} {img.category}</p>
                    <p className="text-xs text-gray-200">{img.occasion}</p>
                    <p className="text-xs text-gold-200">{img.style}</p>
                  </div>
                </div>

                {/* Metal Badge */}
                <div className="absolute top-3 right-3 bg-luxury-gold/90 text-white px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.metal}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-2xl">
            <p className="text-gray-500">No products match your filters. Try adjusting your selection.</p>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="bg-gradient-gold/10 rounded-2xl p-4 text-sm text-gray-600">
        {selectedCategory && <span>Category: {selectedCategory} • </span>}
        {selectedMetal && <span>Metal: {selectedMetal} • </span>}
        {selectedOccasion && <span>Occasion: {selectedOccasion} • </span>}
        <span>{images.length} products</span>
      </div>
    </div>
  )
}

export default JewelleryImageGallery
