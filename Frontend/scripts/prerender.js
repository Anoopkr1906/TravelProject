import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import process from 'node:process'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const distDir = path.resolve(__dirname, '../dist')
const indexHtmlPath = path.join(distDir, 'index.html')

if (!fs.existsSync(indexHtmlPath)) {
  console.error('Error: dist/index.html does not exist. Run vite build first.')
  process.exit(1)
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8')

const SITE_URL = 'https://www.srikrishnatour.in'

const routes = [
  {
    path: '/services',
    dir: 'services',
    title: 'Tour and Travels Services & Taxi Hire in Ranchi | Shri Krishna Tour and Travels',
    description:
      'Explore premier tour and travels services in Ranchi with Shri Krishna Tour and Travels: 24/7 outstation taxi hire, customized holiday tour packages, hotel bookings, airport transfers, and weekend trips.',
    keywords:
      'Tour and travels services Ranchi, tour and travels in Ranchi, tour and travels Ranchi, taxi services Ranchi, car hire Ranchi, outstation cab Ranchi, hotel booking Jharkhand, tour packages Ranchi, group tour travel agency, Shri Krishna tour and travels',
    breadcrumbName: 'Services',
  },
  {
    path: '/reviews',
    dir: 'reviews',
    title: 'Customer Reviews & Ratings | Shri Krishna Tour and Travels Ranchi',
    description:
      'Read authentic customer reviews for Shri Krishna Tour and Travels. Rated 4.9/5 by travelers in Ranchi for polite drivers, clean cabs, punctual service, and unforgettable tour packages.',
    keywords:
      'Shri Krishna Tour and Travels reviews, tour and travels in Ranchi reviews, Shri Krishna Tour reviews, Ranchi travel agency ratings, best taxi service Ranchi feedback, trusted tour operator Jharkhand',
    breadcrumbName: 'Reviews',
  },
  {
    path: '/experiences',
    dir: 'experiences',
    title: 'Tour and Travel Experiences & Itineraries | Shri Krishna Tour and Travels',
    description:
      'Discover memorable tour and travel stories from guests of Shri Krishna Tour and Travels: spiritual pilgrimages, scenic Netarhat hill trips, and outstation cab tours planned seamlessly from Ranchi.',
    keywords:
      'Shri Krishna Tour and Travels experiences, tour and travels in Ranchi itineraries, Netarhat trip experience, spiritual tour Baidyanath dham, corporate travel Ranchi, Jharkhand tour stories',
    breadcrumbName: 'Experiences',
  },
  {
    path: '/contact',
    dir: 'contact',
    title: 'Contact Tour and Travels in Ranchi | Shri Krishna Tour and Travels - Call 9563526445',
    description:
      'Contact Shri Krishna Tour and Travels in Ranchi, Jharkhand. Call +91 9563526445 for immediate taxi booking, holiday tour packages, 24/7 outstation cabs, and custom trip planning.',
    keywords:
      'contact Shri Krishna Tour and Travels, tour and travels in Ranchi contact number, tour and travels phone Ranchi, cab booking number Ranchi, travel agency phone Ranchi, book taxi Jharkhand',
    breadcrumbName: 'Contact Us',
  },
]

console.log('Generating static pre-rendered HTML files for SPA SEO...')

for (const route of routes) {
  const fullUrl = `${SITE_URL}${route.path}`
  let html = baseHtml

  // Update <title>
  html = html.replace(
    /<title>.*?<\/title>/i,
    `<title>${route.title}</title>`
  )

  // Update meta name="title"
  html = html.replace(
    /<meta\s+name="title"\s+content=".*?"\s*\/?>/i,
    `<meta name="title" content="${route.title}" />`
  )

  // Update meta name="description"
  html = html.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    `<meta name="description" content="${route.description}" />`
  )

  // Update meta name="keywords"
  html = html.replace(
    /<meta\s+name="keywords"\s+content=".*?"\s*\/?>/i,
    `<meta name="keywords" content="${route.keywords}" />`
  )

  // Update canonical
  html = html.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
    `<link rel="canonical" href="${fullUrl}" />`
  )

  // Update og:title
  html = html.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:title" content="${route.title}" />`
  )

  // Update og:description
  html = html.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:description" content="${route.description}" />`
  )

  // Update og:url
  html = html.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:url" content="${fullUrl}" />`
  )

  // Update twitter:title
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${route.title}" />`
  )

  // Update twitter:description
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${route.description}" />`
  )

  // Inject Breadcrumb Schema
  const breadcrumbJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: route.breadcrumbName,
        item: fullUrl,
      },
    ],
  })

  const breadcrumbTag = `\n    <!-- Page Breadcrumb Schema -->\n    <script type="application/ld+json">${breadcrumbJson}</script>\n  </head>`
  html = html.replace('</head>', breadcrumbTag)

  const targetDir = path.join(distDir, route.dir)
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true })
  }

  const targetFile = path.join(targetDir, 'index.html')
  fs.writeFileSync(targetFile, html, 'utf8')
  console.log(`✓ Generated ${route.path} -> dist/${route.dir}/index.html`)
}

console.log('Static route prerendering complete! All routes are indexable by all crawlers.')
