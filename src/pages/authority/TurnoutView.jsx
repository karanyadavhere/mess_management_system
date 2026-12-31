import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CheckCircle2, ScanFace, Scale, Ticket, Users, UserMinus } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { MEAL_META, formatDayLabel, formatShortDate, getRelativeDate } from '../../data/storeData'
import StatTile from '../../components/StatTile'
import MagneticButton from '../../components/MagneticButton'

export default function TurnoutView() {
  const { getScanStats, redeemVoucherCode, vouchers } = useApp()
  const [selectedDate, setSelectedDate] = useState(getRelativeDate(0))
  const [codeInput, setCodeInput] = useState('')
  const [redeemMsg, setRedeemMsg] = useState(null)

  const dates = Array.from({ length: 7 }, (_, i) => getRelativeDate(i - 6))
  const chartData = dates.map((d) => {
    const s = getScanStats(d)
    return {
      date: d,
      label: formatDayLabel(d),
      breakfast: s.breakfast.skipped,
      lunch: s.lunch.skipped,
      dinner: s.dinner.skipped,
      raw: s,
    }
  })

  const cur = getScanStats(selectedDate)
  const totalScanned = cur.breakfast.scanned + cur.lunch.scanned + cur.dinner.scanned
  const totalSkipped = cur.breakfast.skipped + cur.lunch.skipped + cur.dinner.skipped
  const activeVouchers = vouchers.filter((v) => v.status === 'Active')

  const handleRedeem = (e) => {
    e.preventDefault()
    const res = redeemVoucherCode(codeInput)
    setRedeemMsg(res)
    if (res.ok) setCodeInput('')
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-ink">Turnout &amp; Vouchers</h1>
          <p className="text-xs text-ink-muted mt-0.5">Face-scan attendance and counter redemption.</p>
        </div>
        <div className="flex gap-1.5 overflow-x-auto">
          {chartData.map((d) => (
            <button
              key={d.date}
              onClick={() => setSelectedDate(d.date)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-colors ${
                d.date === selectedDate
                  ? 'bg-accent text-accent-fg'
                  : 'glass-subtle text-ink-secondary hover:text-ink'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatTile icon={Users} label="Registered" value={cur.total} hint={formatShortDate(selectedDate)} />
        <StatTile icon={CheckCircle2} label="Scanned (Ate)" value={totalScanned} hint="Across 3 meals" />
        <StatTile icon={UserMinus} label="Missed Scans" value={totalSkipped} hint="Auto-marked skipped" />
        <StatTile
          icon={Scale}
          label="Cook Target"
          value={`${Math.round(
            cur.breakfast.scanned * MEAL_META.breakfast.avgKg +
              cur.lunch.scanned * MEAL_META.lunch.avgKg +
              cur.dinner.scanned * MEAL_META.dinner.avgKg
          )} kg`}
          hint="Based on turnout"
        />
      </div>

      {/* Meal cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {['breakfast', 'lunch', 'dinner'].map((meal) => {
          const s = cur[meal]
          const pct = Math.round((s.scanned / cur.total) * 100)
          return (
            <div key={meal} className="glass rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">{MEAL_META[meal].label}</span>
                <span className="text-[11px] font-mono text-ink-muted">{pct}%</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="glass-subtle rounded-xl p-2.5">
                  <p className="text-[10px] text-ink-muted">Scanned</p>
                  <p className="text-lg font-semibold text-emerald-500 tabular-nums">{s.scanned}</p>
                </div>
                <div className="glass-subtle rounded-xl p-2.5">
                  <p className="text-[10px] text-ink-muted">Skipped</p>
                  <p className="text-lg font-semibold text-rose-500 tabular-nums">{s.skipped}</p>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--glass-border)] overflow-hidden">
                <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Chart + Voucher Redeem */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <ScanFace className="w-4 h-4 text-accent" />
            <h2 className="text-sm font-semibold text-ink">7-Day Missed Scans</h2>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--chart-tick)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--tooltip-bg)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: 'var(--text-primary)',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="breakfast" name="Breakfast" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="lunch" name="Lunch" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="dinner" name="Dinner" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Ticket className="w-4 h-4 text-accent" />
            <h2 className="text-sm font-semibold text-ink">Redeem Tiffin Voucher</h2>
          </div>
          <form onSubmit={handleRedeem} className="space-y-2.5">
            <input
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="e.g. TIF-4821"
              className="glass-input w-full rounded-xl px-3 py-2 text-xs font-mono uppercase"
            />
            <MagneticButton
              type="submit"
              className="w-full py-2 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold"
            >
              Verify &amp; Redeem
            </MagneticButton>
          </form>
          {redeemMsg && (
            <p className={`text-xs font-medium ${redeemMsg.ok ? 'text-emerald-500' : 'text-rose-500'}`}>
              {redeemMsg.message}
            </p>
          )}

          {activeVouchers.length > 0 && (
            <div className="pt-3 border-t border-[var(--glass-border)] space-y-2">
              <p className="text-[10px] uppercase tracking-wider text-ink-muted">Active codes</p>
              {activeVouchers.slice(0, 4).map((v) => (
                <button
                  key={v.id}
                  onClick={() => setCodeInput(v.code)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg glass-subtle text-xs hover:border-[var(--accent-border)]"
                >
                  <span className="font-mono text-accent">{v.code}</span>
                  <span className="text-ink-muted truncate ml-2">@{v.claimedBy}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
