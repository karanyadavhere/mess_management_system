import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AlertTriangle, IndianRupee, Scale, Star, TrendingDown } from 'lucide-react'
import { useMess } from '../../context/MessContext'
import { MEAL_CONFIG, formatShortDate } from '../../data/mockData'
import StatCard from '../../components/StatCard'

export default function TrendsView() {
  const { dailyLogs, feedbackEntries } = useMess()

  const byDateMap = {}
  dailyLogs.forEach((log) => {
    if (!byDateMap[log.date]) {
      byDateMap[log.date] = { date: log.date, cooked: 0, wasted: 0 }
    }
    byDateMap[log.date].cooked += log.cookedKg
    byDateMap[log.date].wasted += log.wastedKg
  })

  const dailySeries = Object.values(byDateMap)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({
      ...d,
      label: formatShortDate(d.date),
      wastePct: d.cooked > 0 ? Math.round((d.wasted / d.cooked) * 1000) / 10 : 0,
    }))

  const totalCooked = dailyLogs.reduce((s, l) => s + l.cookedKg, 0)
  const totalWasted = dailyLogs.reduce((s, l) => s + l.wastedKg, 0)
  const avgWastePct = totalCooked > 0 ? Math.round((totalWasted / totalCooked) * 1000) / 10 : 0
  const totalWasteCost = dailyLogs.reduce((s, l) => s + l.wastedKg * l.costPerKg, 0)

  const mealStats = ['breakfast', 'lunch', 'dinner'].map((meal) => {
    const logs = dailyLogs.filter((l) => l.meal === meal)
    const cooked = logs.reduce((s, l) => s + l.cookedKg, 0)
    const wasted = logs.reduce((s, l) => s + l.wastedKg, 0)
    const wastePct = cooked > 0 ? Math.round((wasted / cooked) * 1000) / 10 : 0
    const avgWasted = logs.length > 0 ? wasted / logs.length : 0
    const fbForMeal = feedbackEntries.filter((f) => f.meal === meal)
    const avgRating =
      fbForMeal.length > 0
        ? (fbForMeal.reduce((s, f) => s + f.rating, 0) / fbForMeal.length).toFixed(1)
        : '—'
    return {
      meal,
      label: MEAL_CONFIG[meal].label,
      color: MEAL_CONFIG[meal].color,
      cooked,
      wasted,
      wastePct,
      avgWasted: Math.round(avgWasted * 10) / 10,
      avgRating,
    }
  })

  const worstMeal = [...mealStats].sort((a, b) => b.wastePct - a.wastePct)[0]
  const potentialMonthlySaving = Math.round((totalWasteCost * 0.4) * (30 / Math.max(1, dailySeries.length)))

  const tagCounts = {}
  feedbackEntries.forEach((fb) => {
    fb.tags.forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1
    })
  })
  const topTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 6)

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h2 className="font-serif text-3xl text-ink">Waste &amp; Cost Trends</h2>
        <p className="text-sm text-ink-muted mt-1">
          Spot over-cooking patterns from daily logs and student feedback to cut food and running costs.
        </p>
      </div>

      {/* Over-Cooking Smart Alert */}
      {worstMeal && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink">
                Over-cooking alert: {worstMeal.label} averages {worstMeal.wastePct}% waste ({worstMeal.avgWasted} kg/day)
              </p>
              <p className="text-xs text-ink-secondary mt-0.5">
                Trimming {worstMeal.label} batch sizes to match headcount forecasts could cut waste by ~40% and save approximately{' '}
                <strong className="text-ink">₹{potentialMonthlySaving.toLocaleString('en-IN')}/month</strong>.
              </p>
            </div>
          </div>
          <span className="shrink-0 text-xs font-extrabold px-3 py-1.5 rounded-full bg-surface text-rose-500 border border-rose-500/30">
            Action Needed
          </span>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Scale}
          label="Total Food Cooked"
          value={`${Math.round(totalCooked)} kg`}
          subtext={`Across ${dailySeries.length} logged days`}
          tone="indigo"
        />
        <StatCard
          icon={TrendingDown}
          label="Total Food Wasted"
          value={`${Math.round(totalWasted)} kg`}
          subtext={`Avg ${avgWastePct}% waste rate`}
          tone={avgWastePct > 12 ? 'rose' : 'teal'}
        />
        <StatCard
          icon={IndianRupee}
          label="Est. Waste Cost"
          value={`₹${Math.round(totalWasteCost).toLocaleString('en-IN')}`}
          subtext="Based on per-kg ingredient cost"
          tone="amber"
        />
        <StatCard
          icon={IndianRupee}
          label="Monthly Saving Potential"
          value={`₹${potentialMonthlySaving.toLocaleString('en-IN')}`}
          subtext="If waste drops by 40%"
          tone="teal"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-surface rounded-2xl p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="text-base font-bold text-ink">Cooked vs. Wasted Food (kg)</h3>
            <p className="text-xs text-ink-muted mt-0.5">
              Notice how waste steadily drops in recent days after adopting headcount forecasts.
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailySeries} margin={{ top: 5, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="cookedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.26} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="wastedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e11d48" stopOpacity={0.34} />
                    <stop offset="95%" stopColor="#e11d48" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderRadius: '12px',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Area
                  type="monotone"
                  dataKey="cooked"
                  name="Cooked (kg)"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fill="url(#cookedGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="wasted"
                  name="Wasted (kg)"
                  stroke="#e11d48"
                  strokeWidth={2.5}
                  fill="url(#wastedGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface rounded-2xl p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="text-base font-bold text-ink">Waste % by Meal</h3>
            <p className="text-xs text-ink-muted mt-0.5">Pinpoints which shift overcooks most.</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mealStats} margin={{ top: 5, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <YAxis unit="%" tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v) => [`${v}%`, 'Avg Waste']}
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderRadius: '12px',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="wastePct" radius={[8, 8, 0, 0]} barSize={46}>
                  {mealStats.map((entry) => (
                    <Cell key={entry.meal} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Feedback Pulse */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-surface rounded-2xl p-5 sm:p-6">
          <h3 className="text-base font-bold text-ink mb-4 flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" /> Student Satisfaction by Meal
          </h3>
          <div className="space-y-3">
            {mealStats.map((m) => (
              <div key={m.meal} className="flex items-center justify-between p-3.5 rounded-xl card-elevated">
                <div>
                  <p className="text-sm font-bold text-ink">{m.label}</p>
                  <p className="text-xs text-ink-muted">Avg {m.wastePct}% wasted</p>
                </div>
                <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-xl border border-line">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-extrabold text-ink tabular-nums">{m.avgRating}</span>
                  <span className="text-xs text-ink-muted">/ 5</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface rounded-2xl p-5 sm:p-6">
          <h3 className="text-base font-bold text-ink mb-4">Most Mentioned Feedback Tags</h3>
          <div className="flex flex-wrap gap-2.5">
            {topTags.map(([tag, count]) => (
              <div
                key={tag}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl card-elevated text-sm"
              >
                <span className="font-semibold text-ink">{tag}</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-accent-soft text-accent">
                  {count}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-muted leading-relaxed">
            New reviews submitted by students automatically feed into these ratings and tags.
          </p>
        </div>
      </div>
    </div>
  )
}
