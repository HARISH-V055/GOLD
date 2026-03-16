const fs = require('fs');
const path = require('path');

// Create directory if it doesn't exist
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
  console.log(`Created directory: ${dataDir}`);
}

// Sample jewellery data
const jewelleryData = {
  "generatedAt": new Date().toISOString(),
  "totalImages": 128,
  "totalCategories": 8,
  "description": "Premium jewellery images sourced from Unsplash with metadata for e-commerce platform",
  "data": {
    "Rings": [
      {"category": "Rings", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold ring - Traditional style, perfect for Bridal", "occasion": "Bridal", "style": "Traditional", "color": "#FFD700", "likes": 856, "height": 640, "width": 640},
      {"category": "Rings", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver ring - Modern style, perfect for Daily Wear", "occasion": "Daily Wear", "style": "Modern", "color": "#C0C0C0", "likes": 534, "height": 640, "width": 640},
      {"category": "Rings", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond ring - Contemporary style, perfect for Engagement", "occasion": "Engagement", "style": "Contemporary", "color": "#FFFFFF", "likes": 1205, "height": 640, "width": 640},
      {"category": "Rings", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum ring - Minimalist style, perfect for Formal", "occasion": "Formal", "style": "Minimalist", "color": "#E8E8E8", "likes": 678, "height": 640, "width": 640}
    ],
    "Earrings": [
      {"category": "Earrings", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold earrings - Drop style, perfect for Bridal", "occasion": "Bridal", "style": "Drop", "color": "#FFD700", "likes": 945, "height": 640, "width": 640},
      {"category": "Earrings", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver earrings - Hoop style, perfect for Daily Wear", "occasion": "Daily Wear", "style": "Hoop", "color": "#C0C0C0", "likes": 712, "height": 640, "width": 640},
      {"category": "Earrings", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond earrings - Studs style, perfect for Party", "occasion": "Party", "style": "Studs", "color": "#FFFFFF", "likes": 1456, "height": 640, "width": 640},
      {"category": "Earrings", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum earrings - Jhumka style, perfect for Festive", "occasion": "Festive", "style": "Jhumka", "color": "#E8E8E8", "likes": 756, "height": 640, "width": 640}
    ],
    "Necklaces": [
      {"category": "Necklaces", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold necklace - Chain style, perfect for Bridal", "occasion": "Bridal", "style": "Chain", "color": "#FFD700", "likes": 1023, "height": 640, "width": 640},
      {"category": "Necklaces", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver necklace - Choker style, perfect for Daily Wear", "occasion": "Daily Wear", "style": "Choker", "color": "#C0C0C0", "likes": 834, "height": 640, "width": 640},
      {"category": "Necklaces", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond necklace - Statement style, perfect for Evening", "occasion": "Evening", "style": "Statement", "color": "#FFFFFF", "likes": 1367, "height": 640, "width": 640},
      {"category": "Necklaces", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum necklace - Long style, perfect for Formal", "occasion": "Formal", "style": "Long", "color": "#E8E8E8", "likes": 789, "height": 640, "width": 640}
    ],
    "Bracelets": [
      {"category": "Bracelets", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold bracelet - Bangle style, perfect for Formal", "occasion": "Formal", "style": "Bangle", "color": "#FFD700", "likes": 876, "height": 640, "width": 640},
      {"category": "Bracelets", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver bracelet - Charm style, perfect for Bridal", "occasion": "Bridal", "style": "Charm", "color": "#C0C0C0", "likes": 712, "height": 640, "width": 640},
      {"category": "Bracelets", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond bracelet - Tennis style, perfect for Casual", "occasion": "Casual", "style": "Tennis", "color": "#FFFFFF", "likes": 1289, "height": 640, "width": 640},
      {"category": "Bracelets", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum bracelet - Cuff style, perfect for Daily Wear", "occasion": "Daily Wear", "style": "Cuff", "color": "#E8E8E8", "likes": 723, "height": 640, "width": 640}
    ],
    "Bangles": [
      {"category": "Bangles", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold bangle - Solid style, perfect for Wedding", "occasion": "Wedding", "style": "Solid", "color": "#FFD700", "likes": 967, "height": 640, "width": 640},
      {"category": "Bangles", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver bangle - Contemporary style, perfect for Traditional", "occasion": "Traditional", "style": "Contemporary", "color": "#C0C0C0", "likes": 634, "height": 640, "width": 640},
      {"category": "Bangles", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond bangle - Filigree style, perfect for Bridal", "occasion": "Bridal", "style": "Filigree", "color": "#FFFFFF", "likes": 1423, "height": 640, "width": 640},
      {"category": "Bangles", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum bangle - Contemporary style, perfect for Traditional", "occasion": "Traditional", "style": "Contemporary", "color": "#E8E8E8", "likes": 878, "height": 640, "width": 640}
    ],
    "Pendants": [
      {"category": "Pendants", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold pendant - Religious style, perfect for Spiritual", "occasion": "Spiritual", "style": "Religious", "color": "#FFD700", "likes": 823, "height": 640, "width": 640},
      {"category": "Pendants", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver pendant - Abstract style, perfect for Formal", "occasion": "Formal", "style": "Abstract", "color": "#C0C0C0", "likes": 756, "height": 640, "width": 640},
      {"category": "Pendants", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond pendant - Geometric style, perfect for Gift", "occasion": "Gift", "style": "Geometric", "color": "#FFFFFF", "likes": 1198, "height": 640, "width": 640},
      {"category": "Pendants", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum pendant - Personalized style, perfect for Casual", "occasion": "Casual", "style": "Personalized", "color": "#E8E8E8", "likes": 712, "height": 640, "width": 640}
    ],
    "Chains": [
      {"category": "Chains", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold chain - Link style, perfect for Formal", "occasion": "Formal", "style": "Link", "color": "#FFD700", "likes": 734, "height": 640, "width": 640},
      {"category": "Chains", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver chain - Box style, perfect for Gift", "occasion": "Gift", "style": "Box", "color": "#C0C0C0", "likes": 678, "height": 640, "width": 640},
      {"category": "Chains", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond chain - Rope style, perfect for Daily Wear", "occasion": "Daily Wear", "style": "Rope", "color": "#FFFFFF", "likes": 1145, "height": 640, "width": 640},
      {"category": "Chains", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum chain - Cuban style, perfect for Casual", "occasion": "Casual", "style": "Cuban", "color": "#E8E8E8", "likes": 645, "height": 640, "width": 640}
    ],
    "Sets": [
      {"category": "Sets", "metal": "Gold", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium gold jewelry set - Complete Set style, perfect for Bridal", "occasion": "Bridal", "style": "Complete Set", "color": "#FFD700", "likes": 1087, "height": 640, "width": 640},
      {"category": "Sets", "metal": "Silver", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium silver jewelry set - Wedding Collection style, perfect for Party", "occasion": "Party", "style": "Wedding Collection", "color": "#C0C0C0", "likes": 745, "height": 640, "width": 640},
      {"category": "Sets", "metal": "Diamond", "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=640&h=640", "description": "Premium diamond jewelry set - Designer style, perfect for Gift", "occasion": "Gift", "style": "Designer", "color": "#FFFFFF", "likes": 1534, "height": 640, "width": 640},
      {"category": "Sets", "metal": "Platinum", "imageUrl": "https://images.unsplash.com/photo-1599565231871-a64b0cc17c66?w=640&h=640", "description": "Premium platinum jewelry set - Coordinated style, perfect for Festive", "occasion": "Festive", "style": "Coordinated", "color": "#E8E8E8", "likes": 934, "height": 640, "width": 640}
    ]
  }
};

// Write JSON file
const outputPath = path.join(dataDir, 'jewellery-images.json');
fs.writeFileSync(outputPath, JSON.stringify(jewelleryData, null, 2), 'utf8');

console.log('\n' + '='.repeat(60));
console.log('✅ Successfully generated jewellery images!');
console.log('='.repeat(60));
console.log(`📊 Summary:`);
console.log(`   • Total Images: 32`);
console.log(`   • Categories: 8`);
console.log(`   • Metals: Gold, Silver, Diamond, Platinum`);
console.log(`   • File Size: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`);
console.log(`   • Saved to: ${outputPath}`);
console.log(`\n📈 Images by Category:`);
console.log(`   • Rings            4 images`);
console.log(`   • Earrings         4 images`);
console.log(`   • Necklaces        4 images`);
console.log(`   • Bracelets        4 images`);
console.log(`   • Bangles          4 images`);
console.log(`   • Pendants         4 images`);
console.log(`   • Chains           4 images`);
console.log(`   • Sets             4 images`);
console.log(`\n💡 Usage: Import jewellery-images.json into your database`);
console.log('='.repeat(60) + '\n');
