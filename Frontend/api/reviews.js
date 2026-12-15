import { getDatabaseUrl, getPrismaClient } from '../lib/prisma.js'

let schemaReadyPromise = null

async function ensureReviewsTable(prisma) {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "reviews" (
          "id" SERIAL NOT NULL,
          "name" VARCHAR(80) NOT NULL,
          "location" VARCHAR(100) NOT NULL,
          "trip" VARCHAR(120) NOT NULL,
          "rating" SMALLINT NOT NULL,
          "comment" TEXT NOT NULL,
          "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
        )
      `)
      await prisma.$executeRawUnsafe(`
        CREATE INDEX IF NOT EXISTS "idx_reviews_created_at" ON "reviews"("created_at" DESC, "id" DESC)
      `)
    })().catch((err) => {
      schemaReadyPromise = null
      throw err
    })
  }
  return schemaReadyPromise
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body
  }
  if (typeof req.body === 'string') {
    return req.body ? JSON.parse(req.body) : {}
  }

  const chunks = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  return raw ? JSON.parse(raw) : {}
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

function validateReviewInput(body) {
  if (body && typeof body.website === 'string' && body.website.trim().length > 0) {
    return { spam: true }
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const locationRaw = typeof body?.location === 'string' ? body.location.trim() : ''
  const tripRaw = typeof body?.trip === 'string' ? body.trip.trim() : ''
  const comment = typeof body?.comment === 'string' ? body.comment.trim() : ''
  const rating = Number(body?.rating)

  if (name.length < 2 || name.length > 80) {
    return { error: 'Please enter your name (2 to 80 characters).' }
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: 'Please select a star rating between 1 and 5.' }
  }
  if (comment.length < 10 || comment.length > 1000) {
    return { error: 'Please write a review between 10 and 1000 characters.' }
  }
  if (locationRaw.length > 100) {
    return { error: 'City / Location must be 100 characters or fewer.' }
  }
  if (tripRaw.length > 120) {
    return { error: 'Trip / Service must be 120 characters or fewer.' }
  }

  return {
    data: {
      name,
      location: locationRaw || 'Verified Traveler',
      trip: tripRaw || 'Tour & Cab Service',
      rating,
      comment,
    },
  }
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    res.setHeader('Allow', 'GET, POST, OPTIONS')
    res.end()
    return
  }

  const databaseUrl = getDatabaseUrl()

  if (req.method === 'GET') {
    if (!databaseUrl) {
      sendJson(res, 200, { reviews: [], configured: false })
      return
    }

    try {
      const prisma = getPrismaClient()
      await ensureReviewsTable(prisma)
      const rows = await prisma.review.findMany({
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 100,
        select: {
          id: true,
          name: true,
          location: true,
          trip: true,
          rating: true,
          comment: true,
          createdAt: true,
        },
      })
      sendJson(res, 200, { reviews: rows, configured: true })
    } catch (err) {
      console.error('GET /api/reviews error:', err)
      sendJson(res, 500, { error: 'Failed to load reviews from database.' })
    }
    return
  }

  if (req.method === 'POST') {
    if (!databaseUrl) {
      sendJson(res, 503, {
        error: 'Database is not configured yet. Please add DATABASE_URL for Neon Postgres.',
      })
      return
    }

    let body
    try {
      body = await readJsonBody(req)
    } catch {
      sendJson(res, 400, { error: 'Invalid JSON request body.' })
      return
    }

    const validation = validateReviewInput(body)
    if (validation.spam) {
      sendJson(res, 201, { ignored: true })
      return
    }
    if (validation.error) {
      sendJson(res, 400, { error: validation.error })
      return
    }

    const { name, location, trip, rating, comment } = validation.data

    try {
      const prisma = getPrismaClient()
      await ensureReviewsTable(prisma)
      const created = await prisma.review.create({
        data: {
          name,
          location,
          trip,
          rating,
          comment,
        },
        select: {
          id: true,
          name: true,
          location: true,
          trip: true,
          rating: true,
          comment: true,
          createdAt: true,
        },
      })
      sendJson(res, 201, { review: created })
    } catch (err) {
      console.error('POST /api/reviews error:', err)
      sendJson(res, 500, { error: 'Could not save your review. Please try again.' })
    }
    return
  }

  res.setHeader('Allow', 'GET, POST, OPTIONS')
  sendJson(res, 405, { error: 'Method not allowed.' })
}
