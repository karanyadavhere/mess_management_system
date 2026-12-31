import { useState } from 'react'
import { ClipboardList, Plus, Trash2, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { useMess } from '../../context/MessContext'
import { MEAL_CONFIG, formatShortDate, getRelativeDate } from '../../data/mockData'
import MagneticButton from '../../components/MagneticButton'

export default function DailyLogsView() {
  const { dailyLogs, addDailyLog, deleteDailyLog } = useMess()

  const [date, setDate] = useState(getRelativeDate(0))
  const [meal, setMeal] = useState('lunch')
  const [cookedKg, setCookedKg] = useState('92')
  const [wastedKg, setWastedKg] = useState('7')
  const [note, setNote] = useState('')
  const [filterMeal, setFilterMeal] = useState('all')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const cooked = Number(cookedKg)
    const wasted = Number(wastedKg)
    if (!cooked || cooked <= 0) {
      setError('Food cooked must be greater than 0 kg.')
      return
    }
    if (wasted < 0 || wasted > cooked) {
      setError('Food wasted must be between 0 and food cooked.')
      return
    }
    setError('')
    addDailyLog({ date, meal, cookedKg: cooked, wastedKg: wasted, note })
    setNote('')
  }

  const filteredLogs = [...dailyLogs]
    .filter((l) => filterMeal === 'all' || l.meal === filterMeal)
    .sort((a, b) => b.date.localeCompare(a.date))

  const getWasteBadge = (pct) => {
    if (pct >= 18) return { label: `${pct}%`, cls: 'bg-rose-500/15 text-rose-500 border-rose-500/30', icon: AlertTriangle }
    if (pct >= 11) return { label: `${pct}%`, cls: 'bg-amber-500/15 text-amber-500 border-amber-500/30', icon: AlertTriangle }
    return { label: `${pct}%`, cls: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30', icon: CheckCircle2 }
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h2 className="font-serif text-3xl text-ink">Daily Cooking &amp; Waste Logs</h2>
        <p className="text-sm text-ink-muted mt-1">
          Record the food cooked and food wasted after each meal to power cost and over-cooking trends.
        </p>
      </div>

      {/* Add Log Form */}
      <form
        onSubmit={handleSubmit}
        className="card-surface rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Plus className="w-4 h-4 text-accent" />
          <h3 className="text-base font-bold text-ink">Record New Meal Log</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input-field w-full rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-1">
              Meal
            </label>
            <select
              value={meal}
              onChange={(e) => setMeal(e.target.value)}
              className="input-field w-full rounded-xl px-3 py-2 text-sm"
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-1">
              Food Cooked (kg)
            </label>
            <input
              type="number"
              min="1"
              step="0.5"
              value={cookedKg}
              onChange={(e) => setCookedKg(e.target.value)}
              className="input-field w-full rounded-xl px-3 py-2 text-sm tabular-nums"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-ink-muted mb-1">
              Food Wasted (kg)
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={wastedKg}
              onChange={(e) => setWastedKg(e.target.value)}
              className="input-field w-full rounded-xl px-3 py-2 text-sm tabular-nums"
            />
          </div>

          <div className="flex items-end">
            <MagneticButton
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-sm font-bold shadow-sm"
            >
              Save Log
            </MagneticButton>
          </div>
        </div>

        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional note (e.g., Adjusted batch size using headcount forecast, rainy evening...)"
          className="input-field w-full rounded-xl px-3.5 py-2 text-sm"
        />

        {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
      </form>

      {/* Logs Table */}
      <div className="card-surface rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-accent" />
            <h3 className="text-base font-bold text-ink">
              Recorded Logs ({filteredLogs.length})
            </h3>
          </div>

          <div className="flex items-center gap-1.5">
            {['all', 'breakfast', 'lunch', 'dinner'].map((m) => (
              <button
                key={m}
                onClick={() => setFilterMeal(m)}
                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-colors ${
                  filterMeal === m
                    ? 'bg-accent text-accent-fg'
                    : 'bg-elevated text-ink-secondary hover:bg-muted'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-elevated text-[10px] font-mono uppercase tracking-wider text-ink-muted border-b border-line">
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Meal</th>
                <th className="px-5 py-3 font-semibold text-right">Cooked</th>
                <th className="px-5 py-3 font-semibold text-right">Wasted</th>
                <th className="px-5 py-3 font-semibold text-center">Waste %</th>
                <th className="px-5 py-3 font-semibold text-right">Est. Loss</th>
                <th className="px-5 py-3 font-semibold">Notes</th>
                <th className="px-5 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredLogs.map((log) => {
                const pct = Math.round((log.wastedKg / log.cookedKg) * 1000) / 10
                const badge = getWasteBadge(pct)
                const BadgeIcon = badge.icon
                const loss = Math.round(log.wastedKg * log.costPerKg)

                return (
                  <tr key={log.id} className="hover:bg-elevated transition-colors">
                    <td className="px-5 py-3 font-medium text-ink whitespace-nowrap">
                      {formatShortDate(log.date)}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${MEAL_CONFIG[log.meal].bgClass}`}>
                        {MEAL_CONFIG[log.meal].label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums text-ink-secondary font-medium">
                      {log.cookedKg} kg
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums text-ink-secondary font-medium">
                      {log.wastedKg} kg
                    </td>
                    <td className="px-5 py-3 text-center whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full border ${badge.cls}`}>
                        <BadgeIcon className="w-3 h-3" /> {badge.label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums font-bold text-rose-500 whitespace-nowrap">
                      ₹{loss}
                    </td>
                    <td className="px-5 py-3 text-xs text-ink-muted max-w-[200px] truncate">
                      {log.note || '—'}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => deleteDailyLog(log.id)}
                        className="p-1.5 text-ink-muted hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                        title="Delete log"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
