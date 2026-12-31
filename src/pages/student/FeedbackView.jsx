import { useState } from 'react'
import { Star } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { MEAL_META, formatShortDate } from '../../data/storeData'
import MagneticButton from '../../components/MagneticButton'
import FeedbackModal from '../../components/FeedbackModal'

export default function FeedbackView() {
  const { notifications, feedback, triggerFeedbackAlert } = useApp()
  const [active, setActive] = useState(null)
  const pending = notifications.filter((n) => n.status === 'pending')

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">Meal Feedback</h1>
          <p className="text-xs text-ink-muted mt-0.5">Post-meal reviews sent after each service.</p>
        </div>
        <div className="flex gap-2">
          {['breakfast', 'lunch', 'dinner'].map((m) => (
            <button
              key={m}
              onClick={() => triggerFeedbackAlert(m)}
              className="px-3 py-1.5 rounded-xl glass-subtle hover:border-[var(--accent-border)] text-xs font-medium text-ink-secondary hover:text-ink"
            >
              + {MEAL_META[m].label} alert
            </button>
          ))}
        </div>
      </div>

      {/* Pending */}
      {pending.length > 0 && (
        <div className="glass rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-ink">Pending Reviews ({pending.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pending.map((n) => (
              <div key={n.id} className="glass-subtle rounded-xl p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink">{MEAL_META[n.meal].label}</p>
                  <p className="text-[11px] text-ink-muted truncate mt-0.5">{n.dish}</p>
                </div>
                <MagneticButton
                  onClick={() => setActive(n)}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold"
                >
                  Rate
                </MagneticButton>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* History */}
      <div className="glass rounded-2xl p-5">
        <h2 className="text-sm font-semibold text-ink mb-4">Recent Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {feedback.map((f) => (
            <div key={f.id} className="glass-subtle rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink">
                  {MEAL_META[f.meal].label} <span className="text-ink-muted font-mono ml-1">{formatShortDate(f.date)}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-amber-400 font-mono">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {f.rating}
                </span>
              </div>
              {f.comment && <p className="text-xs text-ink-secondary">{f.comment}</p>}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1">
                  {f.tags.map((t) => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full glass-subtle text-ink-muted">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-mono text-ink-muted">@{f.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {active && <FeedbackModal notification={active} onClose={() => setActive(null)} />}
    </div>
  )
}
