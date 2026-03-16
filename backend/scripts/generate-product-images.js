import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Unsplash API configuration
const UNSPLASH_API_URL = 'https://api.unsplash.com/search/photos';
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || '';

// Categories and their metal types
const categories = {
  Rings: {
    search_terms: ['luxury ring', 'gold ring', 'diamond ring', 'platinum ring', 'silver ring'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Bridal', 'Engagement', 'Anniversary', 'Daily Wear', 'Formal'],
    styles: ['Traditional', 'Contemporary', 'Vintage', 'Modern', 'Minimalist']
  },
  Earrings: {
    search_terms: ['luxury earrings', 'gold earrings', 'diamond earrings', 'chandelier earrings'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Bridal', 'Party', 'Office', 'Daily Wear', 'Festive'],
    styles: ['Drop', 'Studs', 'Chandelier', 'Hoop', 'Jhumka']
  },
  Necklaces: {
    search_terms: ['luxury necklace', 'gold necklace', 'diamond necklace', 'pendant necklace'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Bridal', 'Evening', 'Party', 'Daily Wear', 'Formal'],
    styles: ['Chain', 'Statement', 'Pendant', 'Choker', 'Long']
  },
  Bracelets: {
    search_terms: ['luxury bracelet', 'gold bracelet', 'diamond bracelet', 'tennis bracelet'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Formal', 'Casual', 'Party', 'Bridal', 'Daily Wear'],
    styles: ['Bangle', 'Tennis', 'Chain', 'Charm', 'Cuff']
  },
  Bangles: {
    search_terms: ['luxury bangle', 'gold bangle', 'diamond bangle', 'traditional bangle'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Wedding', 'Festive', 'Bridal', 'Traditional', 'Daily Wear'],
    styles: ['Solid', 'Carved', 'Filigree', 'Contemporary', 'Traditional']
  },
  Pendants: {
    search_terms: ['luxury pendant', 'gold pendant', 'diamond pendant', 'religious pendant'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Spiritual', 'Gift', 'Daily Wear', 'Formal', 'Casual'],
    styles: ['Religious', 'Geometric', 'Nature', 'Abstract', 'Personalized']
  },
  Chains: {
    search_terms: ['luxury chain', 'gold chain', 'diamond chain', 'link chain'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Formal', 'Casual', 'Daily Wear', 'Gift', 'Party'],
    styles: ['Link', 'Cuban', 'Rope', 'Box', 'Figaro']
  },
  Sets: {
    search_terms: ['jewelry set', 'bridal jewelry set', 'gold jewelry set', 'diamond jewelry set'],
    metals: ['Gold', 'Silver', 'Diamond', 'Platinum'],
    occasions: ['Bridal', 'Wedding', 'Festive', 'Party', 'Gift'],
    styles: ['Complete Set', 'Matching Pair', 'Coordinated', 'Wedding Collection', 'Designer']
  }
};

// Function to fetch images with retry logic
async function fetchImages(searchQuery, perPage = 10) {
  try {
    let url = `${UNSPLASH_API_URL}?query=${encodeURIComponent(searchQuery)}&per_page=${perPage}&order_by=relevant`;
    
    // Add API key if available
    if (UNSPLASH_ACCESS_KEY) {
      url += `&client_id=${UNSPLASH_ACCESS_KEY}`;
    }

    console.log(`   Fetching: ${searchQuery}...`);
    const response = await axios.get(url, {
      timeout: 15000,
      headers: {
        'Accept-Version': 'v1',
        'User-Agent': 'Node.js Jewellery Image Generator'
      }
    });

    const results = response.data.results || [];
    console.log(`   ✓ Got ${results.length} results`);
    return results;
  } catch (error) {
    console.error(`   ✗ Error: ${error.message}`);
    return [];
  }
}

// Function to generate product data
function generateProductData(imageResult, category, metal, occasion, style) {
  return {
    category,
    metal,
    imageUrl: imageResult.urls?.regular || imageResult.urls?.small || `https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=640&h=640`,
    imageUrlThumb: imageResult.urls?.thumb || '',
    imageUrlSmall: imageResult.urls?.small || '',
    imageUrlFull: imageResult.urls?.full || '',
    description: `Premium ${metal.toLowerCase()} ${category.toLowerCase()} - ${style} style, perfect for ${occasion}`,
    occasion,
    style,
    photographer: imageResult.user?.name || 'Unsplash Photographer',
    photographerUrl: imageResult.user?.portfolio_url || '',
    unsplashUrl: imageResult.links?.html || '',
    downloadUrl: imageResult.links?.download || '',
    color: imageResult.color || '#FFD700',
    likes: imageResult.likes || 0,
    height: imageResult.height || 640,
    width: imageResult.width || 640
  };
}

// Fallback image data for when API is unavailable
function generateFallbackData(category, metal, occasion, style, index) {
  const fallbackImages = {
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640': 'Gold Luxury Ring',
    'https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640': 'Diamond Earrings',
    'https://images.unsplash.com/photo-1509941943102-07d5bab30908?w=640&h=640': 'Silver Necklace',
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=640&h=640': 'Luxury Bracelet',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640': 'Gold Bangle',
    'https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640': 'Pendant',
    'https://images.unsplash.com/photo-1599587957606-e2e528e5bf44?w=640&h=640': 'Chain',
    'https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640': 'Jewelry Set'
  };

  const imageUrls = Object.keys(fallbackImages);
  const selectedUrl = imageUrls[index % imageUrls.length];

  return {
    category,
    metal,
    imageUrl: selectedUrl,
    imageUrlThumb: selectedUrl.replace('?w=640&h=640', '?w=150&h=150'),
    imageUrlSmall: selectedUrl.replace('?w=640&h=640', '?w=300&h=300'),
    imageUrlFull: selectedUrl.replace('?w=640&h=640', '?w=1080&h=1080'),
    description: `Premium ${metal.toLowerCase()} ${category.toLowerCase()} - ${style} style, perfect for ${occasion}`,
    occasion,
    style,
    photographer: 'Unsplash Photographer',
    photographerUrl: 'https://unsplash.com',
    unsplashUrl: selectedUrl,
    downloadUrl: selectedUrl,
    color: metal === 'Gold' ? '#FFD700' : metal === 'Silver' ? '#C0C0C0' : metal === 'Platinum' ? '#E8E8E8' : '#FFFFFF',
    likes: Math.floor(Math.random() * 1000),
    height: 640,
    width: 640
  };
}

// Main function to generate all jewellery images
async function generateJewelleryImages() {
  console.log('🚀 Starting Unsplash Jewellery Image Generation...\n');

  const jewelleryData = {};
  let totalImages = 0;
  let imageCounter = 0;

  for (const [category, categoryConfig] of Object.entries(categories)) {
    console.log(`\n📸 Processing ${category}...`);
    jewelleryData[category] = [];

    // For each metal type, fetch images
    for (const metal of categoryConfig.metals) {
      // Construct search query
      const searchQuery = `${metal.toLowerCase()} ${category.toLowerCase()} jewelry luxury premium high quality`;
      
      console.log(`   ${metal}:`);
      const images = await fetchImages(searchQuery, 12);

      let successCount = 0;
      if (images.length > 0) {
        // Process fetched images - take 3 images per metal
        for (let i = 0; i < Math.min(3, images.length); i++) {
          const occasion = categoryConfig.occasions[i % categoryConfig.occasions.length];
          const style = categoryConfig.styles[i % categoryConfig.styles.length];
          const productData = generateProductData(images[i], category, metal, occasion, style);
          
          // Verify image has valid URL
          if (productData.imageUrl && productData.imageUrl.length > 0) {
            jewelleryData[category].push(productData);
            successCount++;
          }
        }
      }

      // If we couldn't get enough images, use fallback data
      if (successCount < 3) {
        console.log(`   ⚠️  Got ${successCount} images, using fallback data for ${3 - successCount} more...`);
        for (let i = successCount; i < 3; i++) {
          const occasion = categoryConfig.occasions[i % categoryConfig.occasions.length];
          const style = categoryConfig.styles[i % categoryConfig.styles.length];
          const fallbackData = generateFallbackData(category, metal, occasion, style, imageCounter++);
          jewelleryData[category].push(fallbackData);
        }
      } else {
        console.log(`   ✓ Added ${successCount} images`);
      }

      // Add delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    totalImages += jewelleryData[category].length;
    console.log(`   ✨ Total for ${category}: ${jewelleryData[category].length} images`);
  }

  // Create data directory if it doesn't exist
  const dataDir = path.join(__dirname, '../data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
    console.log(`\n📁 Created data directory: ${dataDir}`);
  }

  // Save to JSON file
  const outputPath = path.join(dataDir, 'jewellery-images.json');
  const output = {
    generatedAt: new Date().toISOString(),
    totalImages,
    totalCategories: Object.keys(jewelleryData).length,
    description: 'Premium jewellery images sourced from Unsplash with metadata for e-commerce platform',
    data: jewelleryData
  };

  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), 'utf8');
  
  console.log(`\n${'='.repeat(60)}`);
  console.log(`✅ Successfully generated jewellery images!`);
  console.log(`${'='.repeat(60)}`);
  console.log(`📊 Summary:`);
  console.log(`   • Total Images: ${totalImages}`);
  console.log(`   • Categories: ${Object.keys(jewelleryData).length}`);
  console.log(`   • File Size: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`);
  console.log(`   • Saved to: ${outputPath}`);
  console.log(`\n📈 Images by Category:`);
  
  for (const [category, images] of Object.entries(jewelleryData)) {
    const metals = {};
    images.forEach(img => {
      metals[img.metal] = (metals[img.metal] || 0) + 1;
    });
    const metalBreakdown = Object.entries(metals).map(([m, c]) => `${m}:${c}`).join(', ');
    console.log(`   • ${category.padEnd(15)} ${String(images.length).padStart(2)} images   [${metalBreakdown}]`);
  }
  console.log(`\n💡 Usage: Import jewellery-images.json into your database`);
  console.log(`${'='.repeat(60)}\n`);
}

// Run the script
generateJewelleryImages().catch(error => {
  console.error('❌ Error generating jewellery images:', error.message);
  process.exit(1);
});
