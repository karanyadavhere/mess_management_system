import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { MEAL_META, formatShortDate, getRelativeDate } from '../../data/storeData'
import MagneticButton from '../../components/MagneticButton'

export default function DailyLogs() {
  const { dailyLogs, addDailyLog, deleteDailyLog } = useApp()
  const [date, setDate] = useState(getRelativeDate(0))
  const [meal, setMeal] = useState('lunch')
  const [cookedKg, setCookedKg] = useState('92')
  const [wastedKg, setWastedKg] = useState('8')
  const [note, setNote] = useState('')
  const [filter, setFilter] = useState('all')

  const handleSubmit = (e) => {
    e.preventDefault()
    const c = Number(cookedKg)
    const w = Number(wastedKg)
    if (!c || w < 0 || w > c) return
    addDailyLog({ date, meal, cookedKg: c, wastedKg: w, note })
    setNote('')
  }

  const rows = [...dailyLogs]
    .filter((l) => filter === 'all' || l.meal === filter)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-semibold text-ink">Daily Logs</h1>
        <p className="text-xs text-ink-muted mt-0.5">Record cooked and wasted quantities per meal.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs" />
        <select value={meal} onChange={(e) => setMeal(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs">
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
        </select>
        <input type="number" min="1" step="0.5" value={cookedKg} onChange={(e) => setCookedKg(e.target.value)} placeholder="Cooked kg" className="glass-input rounded-xl px-3 py-2 text-xs tabular-nums" />
        <input type="number" min="0" step="0.5" value={wastedKg} onChange={(e) => setWastedKg(e.target.value)} placeholder="Wasted kg" className="glass-input rounded-xl px-3 py-2 text-xs tabular-nums" />
        <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (optional)" className="glass-input rounded-xl px-3 py-2 text-xs" />
        <MagneticButton type="submit" className="py-2 px-4 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold">
          Save log
        </MagneticButton>
      </form>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--glass-border)] flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">{rows.length} entries</span>
          <div className="flex gap-1">
            {['all', 'breakfast', 'lunch', 'dinner'].map((m) => (
              <button
                key={m}
                onClick={() => setFilter(m)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize ${
                  filter === m ? 'bg-accent text-accent-fg' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--glass-border)] text-[10px] uppercase tracking-wider text-ink-muted">
                <th className="px-4 py-2.5">Date</th>
                <th className="px-4 py-2.5">Meal</th>
                <th className="px-4 py-2.5 text-right">Cooked</th>
                <th className="px-4 py-2.5 text-right">Wasted</th>
                <th className="px-4 py-2.5 text-right">Waste %</th>
                <th className="px-4 py-2.5">Note</th>
                <th className="px-4 py-2.5 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--glass-border)]">
              {rows.map((l) => {
                const pct = Math.round((l.wastedKg / l.cookedKg) * 1000) / 10
                const tone = pct >= 16 ? 'text-rose-500' : pct >= 10 ? 'text-amber-500' : 'text-emerald-500'
                return (
                  <tr key={l.id} className="hover:bg-[var(--glass-hover-bg)]">
                    <td className="px-4 py-2.5 font-mono text-ink whitespace-nowrap">{formatShortDate(l.date)}</td>
                    <td className="px-4 py-2.5 text-ink-secondary">{MEAL_META[l.meal].label}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-ink">{l.cookedKg} kg</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-ink-secondary">{l.wastedKg} kg</td>
                    <td className={`px-4 py-2.5 text-right font-mono font-semibold ${tone}`}>{pct}%</td>
                    <td className="px-4 py-2.5 text-ink-muted max-w-[200px] truncate">{l.note || '—'}</td>
                    <td className="px-4 py-2.5 text-right">
                      <button onClick={() => deleteDailyLog(l.id)} className="text-ink-muted hover:text-rose-500">
                        <Trash2 className="w-3.5 h-3.5" />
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
