import { CheckCircle2, ScanFace, UserX } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import {
  DIET_META,
  MEAL_META,
  formatDayLabel,
  formatShortDate,
  getMenuForDate,
} from '../../data/storeData'
import MagneticButton from '../../components/MagneticButton'

export default function AttendanceLog() {
  const { attendance, toggleFaceScan, policy } = useApp()
  const dates = Object.keys(attendance).sort((a, b) => b.localeCompare(a))

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-ink">Face-Scan Attendance</h1>
          <p className="text-xs text-ink-muted mt-0.5">
            Automatic record from the dining counter scanner.
          </p>
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--glass-border)] text-[10px] uppercase tracking-wider text-ink-muted">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Meal</th>
                <th className="px-4 py-3 font-medium">Menu</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Scan Status</th>
                <th className="px-4 py-3 font-medium text-right">Points</th>
                <th className="px-4 py-3 font-medium text-right">Demo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--glass-border)]">
              {dates.flatMap((date) => {
                const menu = getMenuForDate(date)
                return ['breakfast', 'lunch', 'dinner'].map((meal) => {
                  const rec = attendance[date]?.[meal] || { status: 'pending' }
                  const diet = DIET_META[menu[meal].diet]
                  const scanned = rec.status === 'scanned'
                  const skipped = rec.status === 'skipped'
                  const pts = skipped && diet.eligible ? `+${policy.pointsPerSpecialSkip}` : '—'

                  return (
                    <tr key={`${date}-${meal}`} className="hover:bg-[var(--glass-hover-bg)] transition-colors">
                      <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">
                        {formatDayLabel(date)} <span className="text-ink-muted font-mono ml-1">{formatShortDate(date)}</span>
                      </td>
                      <td className="px-4 py-3 text-ink-secondary whitespace-nowrap">
                        {MEAL_META[meal].label}
                      </td>
                      <td className="px-4 py-3 text-ink-secondary max-w-[200px] truncate">
                        {menu[meal].dish}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${diet.badge}`}>
                          {diet.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {scanned ? (
                          <span className="inline-flex items-center gap-1 text-emerald-500 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Scanned
                          </span>
                        ) : skipped ? (
                          <span className="inline-flex items-center gap-1 text-rose-500 font-medium">
                            <UserX className="w-3.5 h-3.5" /> Skipped
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-ink-muted">
                            <ScanFace className="w-3.5 h-3.5" /> Pending
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-semibold text-accent whitespace-nowrap">
                        {pts}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <MagneticButton
                          onClick={() => toggleFaceScan(date, meal)}
                          className="px-2.5 py-1 rounded-lg glass-subtle hover:border-[var(--accent-border)] text-[11px] font-medium text-ink-secondary hover:text-ink"
                        >
                          {scanned ? 'No-scan' : 'Scan'}
                        </MagneticButton>
                      </td>
                    </tr>
                  )
                })
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
