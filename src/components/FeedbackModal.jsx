import { useState } from 'react'
import { Star, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { FEEDBACK_TAGS, MEAL_META } from '../data/storeData'
import MagneticButton from './MagneticButton'

export default function FeedbackModal({ notification, onClose }) {
  const { submitFeedback } = useApp()
  const [rating, setRating] = useState(4)
  const [tags, setTags] = useState([])
  const [comment, setComment] = useState('')

  if (!notification) return null

  const toggleTag = (tag) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    submitFeedback({
      notificationId: notification.id,
      date: notification.date,
      meal: notification.meal,
      rating,
      tags,
      comment,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="glass-strong rounded-2xl w-full max-w-md overflow-hidden animate-fade-in">
        <div className="px-5 py-4 border-b border-[var(--glass-border)] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-ink">
              Rate {MEAL_META[notification.meal].label}
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">{notification.dish}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-ink-muted hover:text-ink">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => setRating(n)} className="p-1">
                <Star
                  className={`w-6 h-6 transition-colors ${
                    n <= rating ? 'fill-amber-400 text-amber-400' : 'text-ink-muted'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 text-xs font-medium text-ink-secondary">{rating} / 5</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FEEDBACK_TAGS.map((tag) => {
              const active = tags.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    active
                      ? 'bg-accent text-accent-fg border-accent'
                      : 'glass-subtle text-ink-secondary hover:text-ink'
                  }`}
                >
                  {tag}
                </button>
              )
            })}
          </div>

          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What should change?"
            className="glass-input w-full rounded-xl px-3 py-2 text-sm"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-ink"
            >
              Later
            </button>
            <MagneticButton
              type="submit"
              className="px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold"
            >
              Submit
            </MagneticButton>
          </div>
        </form>
      </div>
    </div>
  )
}
