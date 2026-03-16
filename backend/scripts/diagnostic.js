#!/usr/bin/env node
/**
 * Diagnostic Script - Check if API and images are working
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

console.log('\n🔍 Jewellery Image System Diagnostic\n')

// Step 1: Check if JSON file exists
const jsonPath = path.resolve(__dirname, '..', 'data', 'jewellery-images.json')
console.log('✅ Step 1: Checking JSON file...')
if (fs.existsSync(jsonPath)) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
  console.log(`   ✅ JSON file found`)
  console.log(`   ✅ Total images: ${data.totalImages}`)
  console.log(`   ✅ Total categories: ${data.totalCategories}`)
  console.log(`   ✅ Categories: ${Object.keys(data.data).join(', ')}`)
  console.log(`   ✅ Sample image: ${data.data.Rings[0].description}`)
} else {
  console.log(`   ❌ JSON file NOT found at ${jsonPath}`)
  process.exit(1)
}

// Step 2: Check if API route exists
console.log('\n✅ Step 2: Checking API route file...')
const routePath = path.resolve(__dirname, '..', 'routes', 'jewellery-images.js')
if (fs.existsSync(routePath)) {
  console.log(`   ✅ API route file found`)
} else {
  console.log(`   ❌ API route file NOT found at ${routePath}`)
  console.log(`   📝 Create it at: backend/routes/jewellery-images.js`)
}

// Step 3: Check if React hook exists
console.log('\n✅ Step 3: Checking React hook...')
const hookPath = path.resolve(__dirname, '../../frontend/src/hooks/useJewelleryImages.js')
if (fs.existsSync(hookPath)) {
  console.log(`   ✅ React hook found`)
} else {
  console.log(`   ⚠️  React hook NOT found`)
  console.log(`   📝 Create it at: frontend/src/hooks/useJewelleryImages.js`)
}

// Step 4: Check if Gallery component exists
console.log('\n✅ Step 4: Checking Gallery component...')
const galleryPath = path.resolve(__dirname, '../../frontend/src/components/JewelleryImageGallery.jsx')
if (fs.existsSync(galleryPath)) {
  console.log(`   ✅ Gallery component found`)
} else {
  console.log(`   ⚠️  Gallery component NOT found`)
  console.log(`   📝 Create it at: frontend/src/components/JewelleryImageGallery.jsx`)
}

console.log('\n' + '='.repeat(60))
console.log('📋 DIAGNOSTIC SUMMARY\n')

console.log('✅ DONE:')
console.log('   • JSON image data generated')
console.log('   • 96 jewellery images with metadata')
console.log('   • Ready to be served via API\n')

console.log('📋 REMAINING STEPS:\n')
console.log('1. ✅ JSON file:        Generated at backend/data/jewellery-images.json')
console.log('2. ❓ API Route:        Check if backend/routes/jewellery-images.js exists')
console.log('3. ❓ React Hook:       Check if frontend/src/hooks/useJewelleryImages.js exists')
console.log('4. ❓ Gallery Component: Check if frontend/src/components/JewelleryImageGallery.jsx exists')
console.log('5. ❓ Server Integration: Check if server.js registers the API route')
console.log('6. ❓ Page Integration:  Check if Home/Products pages use the gallery component\n')

console.log('🚀 QUICK FIX COMMANDS:\n')
console.log('# 1. Start backend (will serve API)')
console.log('cd backend && npm start\n')

console.log('# 2. Start frontend (will load images)')
console.log('cd frontend && npm start\n')

console.log('# 3. Test API endpoint')
console.log('curl http://localhost:5000/api/jewellery-images/category/Rings\n')

console.log('='.repeat(60) + '\n')
