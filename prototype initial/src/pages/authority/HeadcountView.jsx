import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChefHat, ScanFace, Scale, Users, UserMinus, CheckCircle2 } from 'lucide-react'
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

export default function HeadcountView() {
  const { getFaceScanStatsForDate } = useMess()
  const [selectedDate, setSelectedDate] = useState(getRelativeDate(0))

  // Last 7 days of face-scan attendance (offset -6 .. 0)
  const weekDates = Array.from({ length: 7 }, (_, i) => getRelativeDate(i - 6))
  const weekData = weekDates.map((d) => {
    const hc = getFaceScanStatsForDate(d)
    return {
      ...hc,
      label: `${formatDayName(d)}`,
      shortDate: formatShortDate(d),
      breakfastSkip: hc.breakfast.skip,
      lunchSkip: hc.lunch.skip,
      dinnerSkip: hc.dinner.skip,
    }
  })

  const selected = getFaceScanStatsForDate(selectedDate)
  const selectedMenu = getMenuForDate(selectedDate)
  const totalMealsSkipped = selected.breakfast.skip + selected.lunch.skip + selected.dinner.skip
  const totalMealsScanned = selected.breakfast.eat + selected.lunch.eat + selected.dinner.eat

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="bg-accent hero-mesh rounded-3xl p-6 sm:p-8 text-accent-fg shadow-card">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] bg-white/15 px-3 py-1 rounded-full">
          <ChefHat className="w-3.5 h-3.5" /> Authority Kitchen Intelligence
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl tracking-tight">
          Face-Scan Attendance &amp; Turnout
        </h2>
        <p className="mt-1.5 text-sm opacity-90 max-w-2xl">
          Live meal attendance captured automatically as students scan their faces at the dining counter — zero pre-skipping required.
        </p>
      </div>

      {/* Date Selector Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {weekData.map((day) => {
          const isSelected = day.date === selectedDate
          return (
            <button
              key={day.date}
              onClick={() => setSelectedDate(day.date)}
              className={`shrink-0 px-4 py-2.5 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-accent text-accent-fg border-accent shadow-sm'
                  : 'card-surface text-ink-secondary hover:border-accent-border'
              }`}
            >
              <p className="text-xs font-bold">{day.label}</p>
              <p className={`text-[11px] mt-0.5 font-mono ${isSelected ? 'opacity-85' : 'text-ink-muted'}`}>
                {day.shortDate}
              </p>
            </button>
          )
        })}
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Registered Students"
          value={selected.total}
          subtext="Synced from hostel records"
          tone="indigo"
        />
        <StatCard
          icon={CheckCircle2}
          label="Face Scans Recorded"
          value={totalMealsScanned}
          subtext={`Across all 3 meals on ${formatShortDate(selectedDate)}`}
          tone="teal"
        />
        <StatCard
          icon={UserMinus}
          label="Meals Skipped (No Scan)"
          value={totalMealsSkipped}
          subtext={`~${Math.round(totalMealsSkipped * 0.38)} kg batch adjustment`}
          tone="rose"
        />
        <StatCard
          icon={Scale}
          label="Recommended Cook Batch"
          value={`${Math.round(
            selected.breakfast.eat * MEAL_CONFIG.breakfast.avgKgPerStudent +
              selected.lunch.eat * MEAL_CONFIG.lunch.avgKgPerStudent +
              selected.dinner.eat * MEAL_CONFIG.dinner.avgKgPerStudent
          )} kg`}
          subtext="Based on face-scan turnout"
          tone="amber"
        />
      </div>

      {/* Meal-wise Turnout Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['breakfast', 'lunch', 'dinner'].map((meal) => {
          const info = MEAL_CONFIG[meal]
          const menuEntry = selectedMenu[meal]
          const diet = DIET_BADGES[menuEntry.dietType]
          const { eat, skip } = selected[meal]
          const pctEat = Math.round((eat / selected.total) * 100)
          const suggestedKg = Math.round(eat * info.avgKgPerStudent * 1.05)

          return (
            <div key={meal} className="card-surface rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${info.bgClass}`}>
                  {info.label}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${diet.className}`}>
                  {diet.short}
                </span>
              </div>

              <p className="text-xs text-ink-muted mt-2.5 line-clamp-1">{menuEntry.item}</p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3">
                  <p className="text-[11px] font-semibold text-emerald-500">Scanned (Ate)</p>
                  <p className="text-2xl font-extrabold text-ink tabular-nums">{eat}</p>
                </div>
                <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3">
                  <p className="text-[11px] font-semibold text-rose-500">No Scan (Skipped)</p>
                  <p className="text-2xl font-extrabold text-ink tabular-nums">{skip}</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-[11px] font-medium text-ink-muted mb-1.5">
                  <span>Face-scan turnout</span>
                  <span className="tabular-nums font-bold text-ink">{pctEat}% attended</span>
                </div>
                <div className="h-2 w-full bg-rose-500/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${pctEat}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs">
                <span className="text-ink-muted">Target cook batch:</span>
                <span className="font-mono font-extrabold text-accent tabular-nums">~{suggestedKg} kg</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* 7-Day Skips Bar Chart */}
      <div className="card-surface rounded-2xl p-5 sm:p-6">
        <div className="mb-5">
          <h3 className="text-base font-bold text-ink flex items-center gap-2">
            <ScanFace className="w-4 h-4 text-accent" /> 7-Day Missed Scans by Meal
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            Track how many students missed Breakfast, Lunch, and Dinner over the last 7 days to right-size future batches.
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekData} margin={{ top: 5, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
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
              <Bar dataKey="breakfastSkip" name="Breakfast Skipped" fill="#d97706" radius={[6, 6, 0, 0]} />
              <Bar dataKey="lunchSkip" name="Lunch Skipped" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="dinnerSkip" name="Dinner Skipped" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Day-wise Summary Table */}
      <div className="card-surface rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-line">
          <h3 className="text-base font-bold text-ink">7-Day Face-Scan Attendance Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-elevated text-[10px] font-mono uppercase tracking-wider text-ink-muted border-b border-line">
                <th className="px-5 py-3 font-semibold">Day</th>
                <th className="px-5 py-3 font-semibold">Breakfast (Scanned / Skipped)</th>
                <th className="px-5 py-3 font-semibold">Lunch (Scanned / Skipped)</th>
                <th className="px-5 py-3 font-semibold">Dinner (Scanned / Skipped)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {weekData.map((d) => (
                <tr
                  key={d.date}
                  onClick={() => setSelectedDate(d.date)}
                  className={`cursor-pointer transition-colors ${
                    d.date === selectedDate ? 'bg-accent-soft' : 'hover:bg-elevated'
                  }`}
                >
                  <td className="px-5 py-3 font-semibold text-ink">
                    {d.label} <span className="text-xs font-mono font-normal text-ink-muted">({d.shortDate})</span>
                  </td>
                  <td className="px-5 py-3 tabular-nums">
                    <span className="font-bold text-emerald-500">{d.breakfast.eat}</span>
                    <span className="text-ink-muted mx-1.5">/</span>
                    <span className="font-semibold text-rose-500">{d.breakfast.skip}</span>
                  </td>
                  <td className="px-5 py-3 tabular-nums">
                    <span className="font-bold text-emerald-500">{d.lunch.eat}</span>
                    <span className="text-ink-muted mx-1.5">/</span>
                    <span className="font-semibold text-rose-500">{d.lunch.skip}</span>
                  </td>
                  <td className="px-5 py-3 tabular-nums">
                    <span className="font-bold text-emerald-500">{d.dinner.eat}</span>
                    <span className="text-ink-muted mx-1.5">/</span>
                    <span className="font-semibold text-rose-500">{d.dinner.skip}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
