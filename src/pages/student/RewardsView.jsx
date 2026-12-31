import { Award, BookOpen, Coffee, Ticket } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { SNACK_CATALOG, formatShortDate } from '../../data/storeData'
import StatTile from '../../components/StatTile'
import MagneticButton from '../../components/MagneticButton'

export default function RewardsView() {
  const { getPointsSummary, claimSnack, setActivePage } = useApp()
  const pts = getPointsSummary()

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-ink">Points &amp; Tiffins</h1>
          <p className="text-xs text-ink-muted mt-0.5">
            Redeem {pts.cost} points for 1 approved snack or tiffin.
          </p>
        </div>
        <button
          onClick={() => setActivePage('policy')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
        >
          <BookOpen className="w-3.5 h-3.5" /> Read rebate policy
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <StatTile icon={Award} label="Available Points" value={`${pts.available} pts`} hint={`${pts.earned} earned · ${pts.spent} spent`} />
        <StatTile icon={Coffee} label="Claimable Items" value={pts.claimableCount} hint={`${pts.cost} pts per snack/tiffin`} />
        <StatTile icon={Ticket} label="Vouchers" value={pts.myVouchers.length} hint="Show code at snack counter" />
      </div>

      {/* Progress Slots */}
      <div className="glass rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-ink">Progress to next snack / tiffin</p>
          <p className="text-[11px] text-ink-muted mt-0.5">
            {pts.claimableCount > 0 ? 'Ready to redeem below.' : `${pts.cost - pts.progress} more point(s) needed.`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {Array.from({ length: pts.cost }, (_, i) => {
            const filled = pts.claimableCount > 0 || i < pts.progress
            return (
              <div
                key={i}
                className={`w-9 h-9 rounded-lg border flex items-center justify-center font-mono text-xs font-semibold ${
                  filled
                    ? 'bg-accent text-accent-fg border-accent'
                    : 'glass-subtle text-ink-muted'
                }`}
              >
                {i + 1}
              </div>
            )
          })}
        </div>
      </div>

      {/* Snacks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {SNACK_CATALOG.map((item) => {
          const canClaim = pts.available >= pts.cost
          return (
            <div key={item.id} className="glass rounded-2xl p-4 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full glass-subtle text-ink-secondary">
                    {item.type}
                  </span>
                  <span className="text-xs font-mono font-semibold text-accent">{pts.cost} pts</span>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold text-ink">{item.name}</h3>
                <p className="text-xs text-ink-muted mt-1">{item.desc}</p>
                <p className="text-[11px] font-mono text-ink-muted mt-2">{item.slot}</p>
              </div>
              <MagneticButton
                disabled={!canClaim}
                onClick={() => claimSnack(item.id)}
                className={`w-full py-2 rounded-xl text-xs font-semibold ${
                  canClaim
                    ? 'bg-accent hover:bg-accent-hover text-accent-fg'
                    : 'glass-subtle text-ink-muted cursor-not-allowed opacity-60'
                }`}
              >
                {canClaim ? 'Claim voucher' : `Need ${pts.cost - pts.available} pt(s)`}
              </MagneticButton>
            </div>
          )
        })}
      </div>

      {/* Active Vouchers */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--glass-border)] text-sm font-semibold text-ink">
          My Vouchers
        </div>
        {pts.myVouchers.length === 0 ? (
          <p className="p-6 text-center text-xs text-ink-muted">No vouchers claimed yet.</p>
        ) : (
          <div className="divide-y divide-[var(--glass-border)]">
            {pts.myVouchers.map((v) => (
              <div key={v.id} className="px-5 py-3.5 flex items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-semibold text-ink">{v.name}</p>
                  <p className="text-ink-muted mt-0.5">{formatShortDate(v.date)} · {v.pointsSpent} pts · {v.status}</p>
                </div>
                <span className="font-mono font-semibold px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] text-accent border border-[var(--accent-border)]">
                  {v.code}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
