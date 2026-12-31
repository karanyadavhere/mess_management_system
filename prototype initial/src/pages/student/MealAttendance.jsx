import { Award, CheckCircle2, Info, ScanFace, UserX } from 'lucide-react'
import { useMess } from '../../context/MessContext'
import {
  DIET_BADGES,
  MEAL_CONFIG,
  formatDayName,
  formatShortDate,
  getMenuForDate,
} from '../../data/mockData'
import MagneticButton from '../../components/MagneticButton'

export default function MealAttendance() {
  const { mealAttendance, simulateFaceScan, getRebatePointsSummary, policy } = useMess()
  const pts = getRebatePointsSummary()

  const sortedDates = Object.keys(mealAttendance).sort((a, b) => b.localeCompare(a))

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-ink">Face-Scan Meal Attendance</h2>
          <p className="text-sm text-ink-muted mt-1">
            No pre-skipping required. Every meal you eat is logged by facial recognition at the dining counter; missed <strong className="text-ink">Paneer &amp; Non-Veg</strong> scans auto-award +{policy.pointsPerSpecialSkip} rebate point.
          </p>
        </div>

        <div className="bg-accent-soft border border-accent-border rounded-2xl px-4 py-3 flex items-center gap-3 shrink-0">
          <Award className="w-5 h-5 text-accent" />
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-accent">Rebate Balance</p>
            <p className="text-lg font-extrabold text-ink tabular-nums leading-tight">
              {pts.availablePoints} pts{' '}
              <span className="text-xs font-medium text-ink-secondary">
                ({pts.claimableCount} snack/tiffin ready)
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="card-surface rounded-2xl p-4 flex items-center gap-3 text-xs text-ink-secondary">
        <Info className="w-4 h-4 text-accent shrink-0" />
        <span>
          For prototype testing, you can click <strong className="text-ink">Demo: Simulate Scan / Mark No-Scan</strong> on any meal below to see points &amp; Authority turnout update live.
        </span>
      </div>

      {/* Day-wise Attendance Cards */}
      <div className="space-y-3.5">
        {sortedDates.map((dateStr) => {
          const dayMenu = getMenuForDate(dateStr)
          const dayScans = mealAttendance[dateStr] || {}

          const dayPoints = ['breakfast', 'lunch', 'dinner'].reduce((sum, m) => {
            const eligible = policy.eligibleDietTypes.includes(dayMenu[m].dietType)
            const skipped = dayScans[m]?.status === 'skipped'
            return sum + (skipped && eligible ? policy.pointsPerSpecialSkip : 0)
          }, 0)

          return (
            <div key={dateStr} className="card-surface rounded-2xl p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-line">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-elevated border border-line text-ink-secondary flex items-center justify-center">
                    <ScanFace className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink">
                      {formatDayName(dateStr)} · {formatShortDate(dateStr)}
                    </h3>
                    <p className="text-[11px] text-ink-muted">
                      {dayMenu.day} menu ·{' '}
                      {dayPoints > 0 ? (
                        <span className="font-semibold text-accent">+{dayPoints} rebate pt(s) auto-credited</span>
                      ) : (
                        <span>Face-scan log recorded</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                {['breakfast', 'lunch', 'dinner'].map((meal) => {
                  const info = MEAL_CONFIG[meal]
                  const menuEntry = dayMenu[meal]
                  const diet = DIET_BADGES[menuEntry.dietType]
                  const rec = dayScans[meal] || { status: 'pending', scanTime: null }
                  const isScanned = rec.status === 'scanned'
                  const isSkipped = rec.status === 'skipped'

                  return (
                    <div
                      key={meal}
                      className={`rounded-xl p-3.5 border flex flex-col justify-between gap-3 ${
                        isSkipped
                          ? 'bg-rose-500/10 border-rose-500/30'
                          : isScanned
                          ? 'bg-emerald-500/10 border-emerald-500/30'
                          : 'card-elevated'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${info.bgClass}`}>
                              {info.label}
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${diet.className}`}>
                              {diet.short}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                              isScanned ? 'text-emerald-500' : isSkipped ? 'text-rose-500' : 'text-ink-muted'
                            }`}
                          >
                            {isScanned ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" /> Scanned
                              </>
                            ) : isSkipped ? (
                              <>
                                <UserX className="w-3.5 h-3.5" /> Skipped
                              </>
                            ) : (
                              'Pending'
                            )}
                          </span>
                        </div>

                        <p className="text-xs font-medium mt-2.5 text-ink line-clamp-1">
                          {menuEntry.item}
                        </p>

                        <div className="mt-2 flex items-center justify-between text-[11px]">
                          <span className="text-ink-muted font-mono">
                            {isScanned ? `At ${rec.scanTime}` : info.time}
                          </span>
                          <span className={`font-bold tabular-nums ${isSkipped && diet.eligible ? 'text-accent' : 'text-ink-muted'}`}>
                            {isSkipped
                              ? diet.eligible
                                ? `+${policy.pointsPerSpecialSkip} pt earned`
                                : '0 pts (Veg)'
                              : isScanned
                              ? 'Meal consumed'
                              : diet.eligible
                              ? 'Paneer/Non-Veg'
                              : 'Regular Veg'}
                          </span>
                        </div>
                      </div>

                      <MagneticButton
                        onClick={() => simulateFaceScan(dateStr, meal)}
                        className="w-full py-1.5 px-3 rounded-lg bg-surface border border-line hover:border-accent-border text-[11px] font-semibold text-ink-secondary hover:text-ink"
                      >
                        {isScanned ? 'Demo: Mark No-Scan' : 'Demo: Simulate Face Scan'}
                      </MagneticButton>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
