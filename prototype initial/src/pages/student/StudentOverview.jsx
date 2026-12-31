import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BellRing,
  CheckCircle2,
  Coffee,
  Flame,
  MessageSquareText,
  ScanFace,
  Sparkles,
  UserX,
  Utensils,
  Vote,
} from 'lucide-react'
import { useMess } from '../../context/MessContext'
import {
  DIET_BADGES,
  MEAL_CONFIG,
  formatDayName,
  formatShortDate,
  getMenuForDate,
  getRelativeDate,
} from '../../data/mockData'
import StatCard from '../../components/StatCard'
import MagneticButton from '../../components/MagneticButton'
import { FeedbackModal } from '../../components/NotificationDrawer'

export default function StudentOverview() {
  const {
    session,
    mealAttendance,
    simulateFaceScan,
    getRebatePointsSummary,
    feedbackNotifications,
    triggerMealNotification,
    complaintsPolls,
    setActivePage,
  } = useMess()

  const [reviewNotif, setReviewNotif] = useState(null)

  const today = getRelativeDate(0)
  const todayMenu = getMenuForDate(today)
  const todayScans = mealAttendance[today] || {}
  const pts = getRebatePointsSummary()
  const pendingNotifs = feedbackNotifications.filter((n) => n.status === 'pending')
  const topPolls = [...complaintsPolls].sort((a, b) => b.votes - a.votes).slice(0, 3)

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header Banner */}
      <div className="bg-accent hero-mesh rounded-3xl p-6 sm:p-8 text-accent-fg shadow-card relative overflow-hidden">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] bg-white/15 px-3 py-1 rounded-full">
              <Utensils className="w-3.5 h-3.5" /> Student Portal · @{session?.username}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl tracking-tight">
              Welcome back, <span className="italic">{session?.username}</span>
            </h2>
            <p className="mt-1.5 text-sm opacity-90 max-w-xl">
              Meals are tracked automatically via <strong>Face Scan</strong> at the counter — no pre-skipping required. Missed <strong className="underline decoration-white/40">Paneer or Non-Veg</strong> scans earn <strong>+1 pt</strong>; <strong>{pts.pointsForSnackTiffin} pts</strong> = 1 Snack or Tiffin.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <MagneticButton
              onClick={() => setActivePage('attendance')}
              className="bg-white text-slate-900 hover:bg-slate-100 px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm inline-flex items-center gap-2"
            >
              <ScanFace className="w-4 h-4" /> Face-Scan Log
            </MagneticButton>
            <MagneticButton
              onClick={() => triggerMealNotification('lunch')}
              className="bg-white/15 hover:bg-white/25 text-accent-fg border border-white/25 px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Demo Meal Alert
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Pending Feedback Alert */}
      {pendingNotifs.length > 0 && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
              <BellRing className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">
                Post-meal feedback requested: {MEAL_CONFIG[pendingNotifs[0].meal].label}
              </p>
              <p className="text-xs text-ink-secondary mt-0.5">
                {pendingNotifs[0].menuItem} — share your rating and what should change.
              </p>
            </div>
          </div>
          <MagneticButton
            onClick={() => setReviewNotif(pendingNotifs[0])}
            className="shrink-0 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-2"
          >
            Rate Meal Now <ArrowRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Award}
          label="Available Rebate Points"
          value={`${pts.availablePoints} pts`}
          subtext={`${pts.earnedPoints} earned · ${pts.spentPoints} redeemed`}
          tone="accent"
        />
        <StatCard
          icon={Coffee}
          label="Claimable Snacks / Tiffins"
          value={pts.claimableCount}
          subtext={
            pts.claimableCount > 0
              ? `Ready to claim (${pts.pointsForSnackTiffin} pts each)`
              : `${pts.pointsNeeded} more pt(s) for 1 Tiffin`
          }
          tone="amber"
        />
        <StatCard
          icon={ScanFace}
          label="Face Scans Recorded"
          value={pts.mealsScanned}
          subtext={`${pts.totalMealsSkipped} meals auto-logged skipped`}
          tone="teal"
        />
        <StatCard
          icon={Vote}
          label="Active Polls & Issues"
          value={complaintsPolls.length}
          subtext={`${complaintsPolls.filter((p) => p.type === 'poll').length} polls · ${complaintsPolls.filter((p) => p.type === 'complaint').length} complaints`}
          tone="indigo"
        />
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Face-Scan Attendance */}
        <div className="lg:col-span-2 card-surface rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-ink">
                Today&apos;s Face-Scan Status ({formatDayName(today)}, {formatShortDate(today)})
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Automatically recorded at the dining hall scanner. Missed <strong className="text-ink">Paneer / Non-Veg</strong> scans earn +1 pt.
              </p>
            </div>
            <button
              onClick={() => setActivePage('attendance')}
              className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1"
            >
              Full log <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {['breakfast', 'lunch', 'dinner'].map((meal) => {
              const info = MEAL_CONFIG[meal]
              const menuEntry = todayMenu[meal]
              const diet = DIET_BADGES[menuEntry.dietType]
              const rec = todayScans[meal] || { status: 'pending', scanTime: null }
              const isScanned = rec.status === 'scanned'
              const isSkipped = rec.status === 'skipped'

              return (
                <div
                  key={meal}
                  className={`rounded-2xl border p-4 flex flex-col justify-between transition-all ${
                    isSkipped
                      ? 'bg-rose-500/10 border-rose-500/30'
                      : isScanned
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'card-elevated'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${info.bgClass}`}>
                        {info.label}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${diet.className}`}>
                        {diet.short}
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-muted mt-2 font-mono">{info.time}</p>
                    <p className="text-sm font-semibold mt-1.5 leading-snug text-ink">
                      {menuEntry.item}
                    </p>

                    <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold">
                      {isScanned ? (
                        <span className="text-emerald-500 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Scanned ({rec.scanTime})
                        </span>
                      ) : isSkipped ? (
                        <span className="text-rose-500 inline-flex items-center gap-1">
                          <UserX className="w-3.5 h-3.5" /> No Scan · Skipped
                        </span>
                      ) : (
                        <span className="text-ink-muted inline-flex items-center gap-1">
                          <ScanFace className="w-3.5 h-3.5" /> Awaiting Scan
                        </span>
                      )}
                    </div>
                  </div>

                  <MagneticButton
                    onClick={() => simulateFaceScan(today, meal)}
                    className="mt-4 w-full py-2 px-3 rounded-xl text-xs font-bold bg-surface border border-line hover:border-accent-border text-ink flex items-center justify-center gap-1.5"
                  >
                    <ScanFace className="w-3.5 h-3.5 text-accent" />
                    {isScanned ? 'Demo: Mark No-Scan' : 'Demo: Simulate Scan'}
                  </MagneticButton>
                </div>
              )
            })}
          </div>
        </div>

        {/* Trending Concerns & Polls */}
        <div className="card-surface rounded-2xl p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" />
              <h3 className="text-base font-bold text-ink">Trending Polls</h3>
            </div>
            <button
              onClick={() => setActivePage('community')}
              className="text-xs font-semibold text-accent hover:underline"
            >
              View all
            </button>
          </div>

          <div className="space-y-3 flex-1">
            {topPolls.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage('community')}
                className="w-full text-left p-3.5 rounded-xl card-elevated hover:border-accent-border transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${item.type === 'poll' ? 'bg-indigo-500/15 text-indigo-500' : 'bg-rose-500/15 text-rose-500'}`}>
                    {item.type}
                  </span>
                  <span className="text-xs font-bold text-ink tabular-nums">
                    {item.votes} votes
                  </span>
                </div>
                <p className="text-sm font-semibold text-ink mt-1.5 line-clamp-2">
                  {item.title}
                </p>
                <p className="text-[11px] text-ink-muted mt-1">Status: {item.status}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {reviewNotif && (
        <FeedbackModal notification={reviewNotif} onClose={() => setReviewNotif(null)} />
      )}
    </div>
  )
}
