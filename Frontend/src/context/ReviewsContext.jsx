import { useCallback, useEffect, useMemo, useState } from 'react'
import { HARDCODED_REVIEWS } from '../data/reviews'
import { ReviewsContext } from './useReviews'

export function ReviewsProvider({ children }) {
  const [submittedReviews, setSubmittedReviews] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDatabaseConfigured, setIsDatabaseConfigured] = useState(true)
  const [fetchError, setFetchError] = useState('')

  const loadReviews = useCallback(async () => {
    setIsLoading(true)
    setFetchError('')
    try {
      const response = await fetch('/api/reviews', {
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        throw new Error('Failed to load guest reviews.')
      }

      const data = await response.json()
      setSubmittedReviews(Array.isArray(data.reviews) ? data.reviews : [])
      if (typeof data.configured === 'boolean') {
        setIsDatabaseConfigured(data.configured)
      }
    } catch {
      setFetchError('Showing featured guest testimonials.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    fetch('/api/reviews', {
      headers: { Accept: 'application/json' },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load guest reviews.')
        }
        return response.json()
      })
      .then((data) => {
        if (!active) return
        setSubmittedReviews(Array.isArray(data.reviews) ? data.reviews : [])
        if (typeof data.configured === 'boolean') {
          setIsDatabaseConfigured(data.configured)
        }
        setFetchError('')
      })
      .catch(() => {
        if (!active) return
        setFetchError('Showing featured guest testimonials.')
      })
      .finally(() => {
        if (active) {
          setIsLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const submitReview = useCallback(async (payload) => {
    const response = await fetch('/api/reviews', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.error || 'Could not submit your review. Please try again.')
    }

    if (data.review) {
      setSubmittedReviews((prev) => [data.review, ...prev])
    }

    return data.review
  }, [])

  const allReviews = useMemo(
    () => [...submittedReviews, ...HARDCODED_REVIEWS],
    [submittedReviews]
  )

  const value = useMemo(
    () => ({
      reviews: allReviews,
      submittedCount: submittedReviews.length,
      isLoading,
      isDatabaseConfigured,
      fetchError,
      submitReview,
      reloadReviews: loadReviews,
    }),
    [allReviews, submittedReviews.length, isLoading, isDatabaseConfigured, fetchError, submitReview, loadReviews]
  )

  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>
}
