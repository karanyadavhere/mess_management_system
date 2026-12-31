import { useState } from 'react'
import { BellRing, CheckCircle2, MessageSquareText, Sparkles, Star } from 'lucide-react'
import { useMess } from '../../context/MessContext'
import { MEAL_CONFIG, formatShortDate } from '../../data/mockData'
import MagneticButton from '../../components/MagneticButton'
import { FeedbackModal } from '../../components/NotificationDrawer'

export default function MealFeedback() {
  const { feedbackNotifications, feedbackEntries, triggerMealNotification } = useMess()
  const [activeNotif, setActiveNotif] = useState(null)

  const pending = feedbackNotifications.filter((n) => n.status === 'pending')

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-ink">Meal Feedback</h2>
          <p className="text-sm text-ink-muted mt-1">
            After every meal, a notification asks for your review and what should change.
          </p>
        </div>

        {/* Demo Notification Simulator */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono text-ink-muted uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Demo trigger:
          </span>
          {['breakfast', 'lunch', 'dinner'].map((meal) => (
            <button
              key={meal}
              onClick={() => triggerMealNotification(meal)}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl card-surface hover:border-accent-border text-ink-secondary hover:text-ink transition-colors"
            >
              End {MEAL_CONFIG[meal].label}
            </button>
          ))}
        </div>
      </div>

      {/* Pending Notification Prompts */}
      <div className="card-surface rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <BellRing className="w-4 h-4 text-amber-500" />
          <h3 className="text-base font-bold text-ink">
            Pending Post-Meal Prompts ({pending.length})
          </h3>
        </div>

        {pending.length === 0 ? (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-5 text-center">
            <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto" />
            <p className="text-sm font-bold text-ink mt-2">All caught up!</p>
            <p className="text-xs text-ink-muted mt-0.5">
              Use the demo buttons above to simulate a new notification after Breakfast, Lunch, or Dinner.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pending.map((notif) => (
              <div
                key={notif.id}
                className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${MEAL_CONFIG[notif.meal].bgClass}`}>
                      {MEAL_CONFIG[notif.meal].label}
                    </span>
                    <span className="text-[11px] font-mono text-ink-muted">{notif.timestamp}</span>
                  </div>
                  <p className="text-sm font-bold text-ink mt-2.5">
                    How was today&apos;s {MEAL_CONFIG[notif.meal].label}?
                  </p>
                  <p className="text-xs text-ink-secondary mt-0.5">{notif.menuItem}</p>
                </div>
                <MagneticButton
                  onClick={() => setActiveNotif(notif)}
                  className="self-start px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
                >
                  Write Review &amp; Suggestions
                </MagneticButton>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Reviews Feed */}
      <div className="card-surface rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MessageSquareText className="w-4 h-4 text-accent" />
            <h3 className="text-base font-bold text-ink">Recent Meal Reviews</h3>
          </div>
          <span className="text-xs font-mono text-ink-muted">{feedbackEntries.length} total</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {feedbackEntries.map((fb) => (
            <div key={fb.id} className="rounded-xl card-elevated p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${MEAL_CONFIG[fb.meal].bgClass}`}>
                    {MEAL_CONFIG[fb.meal].label}
                  </span>
                  <span className="text-xs font-mono text-ink-muted">{formatShortDate(fb.date)}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${s <= fb.rating ? 'fill-amber-400 text-amber-400' : 'text-line-strong'}`}
                    />
                  ))}
                </div>
              </div>

              {fb.comment && (
                <p className="text-sm text-ink-secondary mt-2.5 leading-relaxed">
                  &ldquo;{fb.comment}&rdquo;
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {fb.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-ink-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-mono text-ink-muted">@{fb.studentName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeNotif && (
        <FeedbackModal notification={activeNotif} onClose={() => setActiveNotif(null)} />
      )}
    </div>
  )
}
