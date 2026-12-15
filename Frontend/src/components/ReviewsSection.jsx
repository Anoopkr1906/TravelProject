import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useReviews } from '../context/useReviews'
import { IconArrowRight, IconCheck, IconStar } from './Icons'

function formatReviewDate(value) {
  if (!value) return 'Featured Review'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Verified Traveler'
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function ReviewCard({ review }) {
  const safeRating = Math.min(5, Math.max(1, Number(review.rating) || 5))

  return (
    <article className="review-spotlight-card">
      <div>
        <div className="review-card-top-row">
          <div className="review-card-stars" aria-label={`${safeRating} out of 5 stars`}>
            {[...Array(5)].map((_, i) => (
              <IconStar key={i} size={16} filled={i < safeRating} />
            ))}
          </div>
          <span className="review-date-label">
            {review.isFeatured ? 'Featured Guest' : formatReviewDate(review.createdAt)}
          </span>
        </div>
        <p className="review-quote">&ldquo;{review.comment}&rdquo;</p>
      </div>

      <div className="review-author-info">
        <div>
          <strong>{review.name}</strong>
          <span>{review.location}</span>
        </div>
        <span className="review-trip-badge">{review.trip}</span>
      </div>
    </article>
  )
}

const RATING_LABELS = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent Experience',
}

export function ReviewSubmissionForm({ title = 'Share Your Travel Experience' }) {
  const { submitReview } = useReviews()
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [trip, setTrip] = useState('')
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')
  const [website, setWebsite] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const activeRating = hoverRating || rating

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    const trimmedName = name.trim()
    const trimmedComment = comment.trim()

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).')
      return
    }
    if (trimmedComment.length < 10) {
      setErrorMsg('Please share at least 10 characters about your trip.')
      return
    }

    try {
      setIsSubmitting(true)
      await submitReview({
        name: trimmedName,
        location: location.trim(),
        trip: trip.trim(),
        rating,
        comment: trimmedComment,
        website,
      })
      setName('')
      setLocation('')
      setTrip('')
      setRating(5)
      setComment('')
      setSuccessMsg('Thank you! Your review has been published and is now visible on our website.')
    } catch (err) {
      setErrorMsg(err.message || 'Unable to submit review right now. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="review-form-panel">
      <div className="review-form-header">
        <div>
          <h3>{title}</h3>
          <p>Travelled with Shri Krishna Tour and Travels? Leave a review for fellow travelers.</p>
        </div>
        <div className="review-rating-picker">
          <span className="rating-picker-label">
            Your Rating: <strong>{RATING_LABELS[activeRating]}</strong>
          </span>
          <div className="rating-stars-input" role="radiogroup" aria-label="Select star rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={star <= activeRating ? 'star-btn active' : 'star-btn'}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                aria-label={`${star} star${star > 1 ? 's' : ''}`}
                aria-checked={rating === star}
                role="radio"
              >
                <IconStar size={22} filled={star <= activeRating} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <form className="review-submission-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam field */}
        <div className="sr-only-honeypot" aria-hidden="true">
          <label htmlFor="review-website">Website</label>
          <input
            id="review-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="review-form-grid">
          <div className="form-group">
            <label htmlFor="reviewer-name">Your Full Name *</label>
            <input
              id="reviewer-name"
              type="text"
              placeholder="e.g. Rajesh Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reviewer-location">City / State</label>
            <input
              id="reviewer-location"
              type="text"
              placeholder="e.g. Ranchi, Jharkhand"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label htmlFor="reviewer-trip">Trip or Cab Service</label>
            <input
              id="reviewer-trip"
              type="text"
              list="popular-trip-options"
              placeholder="e.g. Netarhat 3D/2N Tour"
              value={trip}
              onChange={(e) => setTrip(e.target.value)}
              maxLength={120}
            />
            <datalist id="popular-trip-options">
              <option value="Patratu Valley Family Tour" />
              <option value="Netarhat Hill Retreat Package" />
              <option value="Baba Baidyanath Dham Pilgrimage" />
              <option value="Ranchi Airport Pickup & Drop" />
              <option value="Outstation Cab Service" />
              <option value="Hundru & Dassam Waterfalls Tour" />
            </datalist>
          </div>
        </div>

        <div className="form-group">
          <div className="comment-label-row">
            <label htmlFor="reviewer-comment">Your Review *</label>
            <span className="char-counter">{comment.trim().length}/1000</span>
          </div>
          <textarea
            id="reviewer-comment"
            rows="3"
            placeholder="Tell us about your driver, cab cleanliness, punctuality, and overall trip experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={1000}
            required
          />
        </div>

        {errorMsg && (
          <p className="review-status-banner error" role="alert">
            {errorMsg}
          </p>
        )}

        {successMsg && (
          <p className="review-status-banner success" role="status">
            <IconCheck size={16} />
            <span>{successMsg}</span>
          </p>
        )}

        <div className="review-form-actions">
          <button type="submit" className="btn-submit-quote" disabled={isSubmitting}>
            {isSubmitting ? 'Publishing Review...' : 'Submit Review'}
          </button>
        </div>
      </form>
    </div>
  )
}

export function HomeReviewsSection() {
  const { reviews, isLoading } = useReviews()
  const visibleReviews = reviews.slice(0, 6)

  return (
    <section id="reviews" className="content-section home-reviews-section">
      <div className="section-header-centered">
        <div className="luxury-kicker">
          <span className="kicker-line" />
          <span>Verified Traveler Reviews</span>
          <span className="kicker-line" />
        </div>
        <h2>What Our Guests Say About Us</h2>
        <p className="section-subtext">
          Read genuine feedback from families, pilgrims, and corporate travelers—or share your own
          journey experience below.
        </p>
      </div>

      {isLoading && reviews.length === 0 ? (
        <p className="reviews-loading-note">Loading traveler reviews...</p>
      ) : (
        <div className="reviews-grid">
          {visibleReviews.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>
      )}

      <div className="home-reviews-footer-bar">
        <Link to="/reviews" className="view-all-reviews-link">
          <span>View All Guest Reviews ({reviews.length})</span>
          <IconArrowRight size={16} />
        </Link>
      </div>

      <ReviewSubmissionForm title="Travelled With Us? Write a Review" />
    </section>
  )
}
