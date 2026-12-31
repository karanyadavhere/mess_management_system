import { useState } from 'react'
import { ArrowRight, Award, Bell, CheckCircle2, Coffee, ScanFace, UserX } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import {
  DIET_META,
  MEAL_META,
  formatDayLabel,
  formatShortDate,
  getMenuForDate,
  getRelativeDate,
} from '../../data/storeData'
import StatTile from '../../components/StatTile'
import MagneticButton from '../../components/MagneticButton'
import FeedbackModal from '../../components/FeedbackModal'

export default function StudentHome() {
  const {
    session,
    attendance,
    toggleFaceScan,
    getPointsSummary,
    notifications,
    posts,
    setActivePage,
  } = useApp()

  const [reviewNotif, setReviewNotif] = useState(null)

  const today = getRelativeDate(0)
  const todayMenu = getMenuForDate(today)
  const todayScans = attendance[today] || {}
  const pts = getPointsSummary()
  const pendingNotif = notifications.find((n) => n.status === 'pending')
  const topPosts = [...posts].sort((a, b) => b.votes - a.votes).slice(0, 3)

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Minimal Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">
            Hello, <span className="font-mono text-lg">{session?.username}</span>
          </h1>
          <p className="text-xs text-ink-muted mt-0.5">
            {formatDayLabel(today)}, {formatShortDate(today)} · Face-scan attendance overview
          </p>
        </div>
        <div className="flex gap-2">
          <MagneticButton
            onClick={() => setActivePage('rewards')}
            className="px-3.5 py-2 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Coffee className="w-3.5 h-3.5" /> Claim Tiffin ({pts.available} pts)
          </MagneticButton>
        </div>
      </div>

      {/* Pending Review Prompt */}
      {pendingNotif && (
        <div className="glass rounded-2xl px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-amber-500/30">
          <div className="flex items-center gap-3 text-xs">
            <Bell className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-ink">
              Feedback requested for <strong>{MEAL_META[pendingNotif.meal].label}</strong> ({pendingNotif.dish})
            </span>
          </div>
          <MagneticButton
            onClick={() => setReviewNotif(pendingNotif)}
            className="self-start sm:self-auto px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-medium hover:bg-amber-500/30"
          >
            Rate meal
          </MagneticButton>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatTile icon={Award} label="Rebate Points" value={pts.available} hint={`${pts.cost} pts = 1 snack/tiffin`} />
        <StatTile icon={Coffee} label="Claimable" value={pts.claimableCount} hint="Ready at snack counter" />
        <StatTile icon={ScanFace} label="Scanned Meals" value={pts.scannedCount} hint={`${pts.specialSkips.length} special missed`} />
        <StatTile icon={Bell} label="Open Polls" value={posts.length} hint="Active community items" />
      </div>

      {/* Today's Meals */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-ink">Today&apos;s Meals</h2>
          <button
            onClick={() => setActivePage('attendance')}
            className="text-xs text-accent hover:underline inline-flex items-center gap-1"
          >
            Full log <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {['breakfast', 'lunch', 'dinner'].map((meal) => {
            const meta = MEAL_META[meal]
            const menu = todayMenu[meal]
            const diet = DIET_META[menu.diet]
            const rec = todayScans[meal] || { status: 'pending' }
            const scanned = rec.status === 'scanned'
            const skipped = rec.status === 'skipped'

            return (
              <div key={meal} className="glass-subtle rounded-xl p-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ink">{meta.label}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${diet.badge}`}>
                      {diet.label}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary mt-2">{menu.dish}</p>
                  <p className="text-[11px] font-mono text-ink-muted mt-1">{meta.time}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--glass-border)]">
                  <span
                    className={`text-[11px] font-medium inline-flex items-center gap-1 ${
                      scanned ? 'text-emerald-500' : skipped ? 'text-rose-500' : 'text-ink-muted'
                    }`}
                  >
                    {scanned ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Scanned
                      </>
                    ) : skipped ? (
                      <>
                        <UserX className="w-3.5 h-3.5" /> Skipped
                      </>
                    ) : (
                      'Pending'
                    )}
                  </span>

                  <button
                    onClick={() => toggleFaceScan(today, meal)}
                    className="text-[11px] font-medium text-accent hover:underline"
                  >
                    {scanned ? 'Mark no-scan' : 'Simulate scan'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Trending Polls */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-ink">Top Complaints &amp; Polls</h2>
          <button
            onClick={() => setActivePage('community')}
            className="text-xs text-accent hover:underline inline-flex items-center gap-1"
          >
            Open panel <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="divide-y divide-[var(--glass-border)]">
          {topPosts.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePage('community')}
              className="w-full py-3 flex items-center justify-between gap-4 text-left hover:opacity-85 transition-opacity"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink truncate">{p.title}</p>
                <p className="text-[11px] text-ink-muted mt-0.5 capitalize">{p.type} · {p.status}</p>
              </div>
              <span className="text-xs font-mono font-semibold text-accent shrink-0">
                {p.votes} votes
              </span>
            </button>
          ))}
        </div>
      </div>

      {reviewNotif && <FeedbackModal notification={reviewNotif} onClose={() => setReviewNotif(null)} />}
    </div>
  )
}
