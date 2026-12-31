import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { AlertTriangle, IndianRupee, Scale, TrendingDown } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { MEAL_META, formatShortDate } from '../../data/storeData'
import StatTile from '../../components/StatTile'

export default function TrendsPage() {
  const { dailyLogs } = useApp()

  const byDate = {}
  dailyLogs.forEach((l) => {
    if (!byDate[l.date]) byDate[l.date] = { date: l.date, cooked: 0, wasted: 0 }
    byDate[l.date].cooked += l.cookedKg
    byDate[l.date].wasted += l.wastedKg
  })
  const series = Object.values(byDate)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({ ...d, label: formatShortDate(d.date) }))

  const cooked = dailyLogs.reduce((s, l) => s + l.cookedKg, 0)
  const wasted = dailyLogs.reduce((s, l) => s + l.wastedKg, 0)
  const wastePct = cooked ? Math.round((wasted / cooked) * 1000) / 10 : 0
  const loss = Math.round(dailyLogs.reduce((s, l) => s + l.wastedKg * l.costPerKg, 0))

  const byMeal = ['breakfast', 'lunch', 'dinner'].map((m) => {
    const list = dailyLogs.filter((l) => l.meal === m)
    const c = list.reduce((s, l) => s + l.cookedKg, 0)
    const w = list.reduce((s, l) => s + l.wastedKg, 0)
    return {
      label: MEAL_META[m].label,
      color: MEAL_META[m].color,
      pct: c ? Math.round((w / c) * 1000) / 10 : 0,
    }
  })

  const worst = [...byMeal].sort((a, b) => b.pct - a.pct)[0]

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-semibold text-ink">Waste Trends</h1>
        <p className="text-xs text-ink-muted mt-0.5">Identify over-cooking and running cost savings.</p>
      </div>

      {worst && (
        <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3 text-xs border-rose-500/30">
          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
          <span className="text-ink-secondary">
            Highest waste: <strong className="text-ink">{worst.label}</strong> at <strong className="text-rose-500">{worst.pct}%</strong> average.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <StatTile icon={Scale} label="Total Cooked" value={`${Math.round(cooked)} kg`} hint={`${series.length} logged days`} />
        <StatTile icon={TrendingDown} label="Total Wasted" value={`${Math.round(wasted)} kg`} hint={`${wastePct}% avg waste`} />
        <StatTile icon={IndianRupee} label="Est. Waste Cost" value={`₹${loss.toLocaleString('en-IN')}`} hint="Ingredient cost impact" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-ink mb-4">Cooked vs. Wasted (kg)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--tooltip-bg)', border: '1px solid var(--glass-border)', borderRadius: '10px', fontSize: '12px', color: 'var(--text-primary)' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area type="monotone" dataKey="cooked" name="Cooked" stroke="#6366f1" fill="#6366f1" fillOpacity={0.18} strokeWidth={2} />
                <Area type="monotone" dataKey="wasted" name="Wasted" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.22} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-ink mb-4">Waste % by Meal</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byMeal} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <YAxis unit="%" tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--tooltip-bg)', border: '1px solid var(--glass-border)', borderRadius: '10px', fontSize: '12px', color: 'var(--text-primary)' }} />
                <Bar dataKey="pct" name="Waste %" radius={[6, 6, 0, 0]} barSize={36}>
                  {byMeal.map((e) => (
                    <Cell key={e.label} fill={e.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
