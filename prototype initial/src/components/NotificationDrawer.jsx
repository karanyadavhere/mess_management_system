import { useState } from 'react'
import { Bell, Star, X, CheckCircle2, Sparkles, UtensilsCrossed } from 'lucide-react'
import { useMess } from '../context/MessContext'
import { FEEDBACK_TAGS, MEAL_CONFIG } from '../data/mockData'
import MagneticButton from './MagneticButton'

export function FeedbackModal({ notification, onClose }) {
  const { submitFeedback } = useMess()
  const [rating, setRating] = useState(4)
  const [hoverRating, setHoverRating] = useState(0)
  const [selectedTags, setSelectedTags] = useState([])
  const [comment, setComment] = useState('')

  if (!notification) return null

  const mealInfo = MEAL_CONFIG[notification.meal]

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    submitFeedback({
      notificationId: notification.id,
      date: notification.date,
      meal: notification.meal,
      rating,
      tags: selectedTags,
      comment,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="card-surface rounded-2xl shadow-card w-full max-w-md animate-fade-up overflow-hidden">
        <div className="bg-accent hero-mesh px-6 py-4 text-accent-fg flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded-full">
              <UtensilsCrossed className="w-3 h-3" /> Post-Meal Check-in
            </span>
            <h3 className="mt-2 text-lg font-bold">How was {mealInfo.label}?</h3>
            <p className="text-xs opacity-85 mt-0.5">{notification.menuItem}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-[11px] font-semibold text-ink-muted uppercase tracking-wider mb-2">
              Your Rating
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hoverRating || rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-line-strong'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm font-semibold text-ink-secondary">
                {rating === 5 ? 'Loved it!' : rating === 4 ? 'Good' : rating === 3 ? 'Okay' : rating === 2 ? 'Needs work' : 'Poor'}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-ink-muted uppercase tracking-wider mb-2">
              Quick Tags
            </label>
            <div className="flex flex-wrap gap-2">
              {FEEDBACK_TAGS.map((tag) => {
                const active = selectedTags.includes(tag)
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                      active
                        ? 'bg-accent text-accent-fg border-accent shadow-sm'
                        : 'bg-elevated text-ink-secondary border-line hover:border-accent-border'
                    }`}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-ink-muted uppercase tracking-wider mb-1.5">
              What should change?
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="e.g., Reduce oil in sabzi, serve rotis hotter after 8:30 PM..."
              className="input-field w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-ink-secondary hover:bg-muted rounded-xl transition-colors"
            >
              Later
            </button>
            <MagneticButton
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-accent-fg bg-accent hover:bg-accent-hover rounded-xl shadow-sm"
            >
              Submit Review
            </MagneticButton>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function NotificationDrawer({ open, onClose, onReview }) {
  const { feedbackNotifications, triggerMealNotification, dismissNotification } = useMess()

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 z-30" onClick={onClose} />
      <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-surface rounded-2xl border border-line shadow-card z-40 overflow-hidden animate-fade-up">
        <div className="px-4 py-3.5 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-accent" />
            <h4 className="text-sm font-bold text-ink">Meal Notifications</h4>
          </div>
          <button
            onClick={() => triggerMealNotification('lunch')}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent bg-accent-soft px-2.5 py-1 rounded-full border border-accent-border"
          >
            <Sparkles className="w-3 h-3" /> Simulate Meal End
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-line">
          {feedbackNotifications.length === 0 ? (
            <div className="p-6 text-center text-sm text-ink-muted">
              All caught up! No pending meal reviews.
            </div>
          ) : (
            feedbackNotifications.map((notif) => {
              const isPending = notif.status === 'pending'
              return (
                <div key={notif.id} className="p-4 hover:bg-elevated transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${MEAL_CONFIG[notif.meal].bgClass}`}>
                        {MEAL_CONFIG[notif.meal].label}
                      </span>
                      <span className="ml-2 text-[11px] text-ink-muted font-mono">{notif.timestamp}</span>
                    </div>
                    <button
                      onClick={() => dismissNotification(notif.id)}
                      className="text-ink-muted hover:text-ink p-0.5"
                      aria-label="Dismiss"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-medium text-ink">
                    {isPending
                      ? `How was ${MEAL_CONFIG[notif.meal].label}? Share a quick review & what should change.`
                      : `Review submitted for ${MEAL_CONFIG[notif.meal].label}.`}
                  </p>
                  <p className="text-[11px] text-ink-muted mt-0.5">{notif.menuItem}</p>
                  <div className="mt-2.5">
                    {isPending ? (
                      <button
                        onClick={() => {
                          onReview(notif)
                          onClose()
                        }}
                        className="text-xs font-semibold text-accent-fg bg-accent hover:bg-accent-hover px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Rate &amp; Suggest Change
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-500">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Feedback sent
                      </span>
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </>
  )
}
