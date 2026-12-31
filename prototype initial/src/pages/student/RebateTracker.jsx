import { Award, CheckCircle2, Coffee, Lock, ShieldAlert, Ticket } from 'lucide-react'
import { useMess } from '../../context/MessContext'
import {
  CLAIMABLE_SNACKS,
  DIET_BADGES,
  MEAL_CONFIG,
  NON_CLAIMABLE_ITEMS,
  formatDayName,
  formatShortDate,
} from '../../data/mockData'
import StatCard from '../../components/StatCard'
import MagneticButton from '../../components/MagneticButton'

export default function RebateTracker() {
  const { getRebatePointsSummary, claimSnackReward, policy } = useMess()
  const pts = getRebatePointsSummary()
  const cost = policy.pointsForSnackTiffin

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-ink">Rebate Points &amp; Tiffin Claims</h2>
          <p className="text-sm text-ink-muted mt-1">
            Points-only policy: earn points exclusively by skipping <strong className="text-ink">Paneer / Non-Veg</strong> meals. Every <strong className="text-ink">{cost} points</strong> unlocks 1 Snack or Tiffin — nothing more.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Award}
          label="Available Points"
          value={`${pts.availablePoints} pts`}
          subtext={`${pts.earnedPoints} earned · ${pts.spentPoints} spent`}
          tone="accent"
        />
        <StatCard
          icon={Coffee}
          label="Snacks / Tiffins Ready"
          value={pts.claimableCount}
          subtext={`${cost} pts = 1 Snack or Tiffin`}
          tone="amber"
        />
        <StatCard
          icon={Ticket}
          label="Vouchers Claimed"
          value={pts.myClaims.length}
          subtext="Redeemable at snack counter"
          tone="indigo"
        />
        <StatCard
          icon={ShieldAlert}
          label="Veg Skips (0 pts)"
          value={pts.vegSkippedItems.length}
          subtext="Helped reduce kitchen waste"
          tone="slate"
        />
      </div>

      {/* 4-Point Stamp Meter */}
      <div className="card-surface rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-accent font-bold">
              Tiffin Progress Meter
            </span>
            <h3 className="text-base font-bold text-ink mt-1">
              {pts.claimableCount > 0
                ? `You have ${pts.claimableCount} Snack/Tiffin claim${pts.claimableCount > 1 ? 's' : ''} unlocked!`
                : `${pts.pointsNeeded} more point(s) needed for your next Snack or Tiffin`}
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">
              Strict Cap: {cost} Rebate Points = 1 Snack or Tiffin, nothing more.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {Array.from({ length: cost }, (_, idx) => {
              const filled = pts.claimableCount > 0 || idx < pts.progressToNext
              return (
                <div
                  key={idx}
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center font-mono text-xs font-bold transition-all ${
                    filled
                      ? 'bg-accent text-accent-fg border-accent shadow-sm'
                      : 'bg-elevated text-ink-muted border-line'
                  }`}
                >
                  {idx + 1}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Claimable Meals vs Locked Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Eligible Snacks & Tiffins (4 pts each) */}
        <div className="lg:col-span-2 card-surface rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-ink">Eligible Snacks &amp; Tiffins</h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Claimable ONLY for these approved items ({cost} points each).
              </p>
            </div>
            <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-accent-soft text-accent border border-accent-border">
              {cost} PTS / ITEM
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {CLAIMABLE_SNACKS.map((snack) => {
              const canClaim = pts.availablePoints >= cost
              return (
                <div
                  key={snack.id}
                  className="card-elevated rounded-2xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30">
                        {snack.type}
                      </span>
                      <span className="text-xs font-mono font-bold text-accent">
                        {cost} pts
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-ink mt-2.5">{snack.name}</h4>
                    <p className="text-xs text-ink-muted mt-1">{snack.note}</p>
                    <p className="text-[11px] font-mono text-ink-muted mt-2">{snack.slot}</p>
                  </div>

                  <MagneticButton
                    disabled={!canClaim}
                    onClick={() => claimSnackReward(snack.id)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                      canClaim
                        ? 'bg-accent hover:bg-accent-hover text-accent-fg shadow-sm'
                        : 'bg-muted text-ink-muted cursor-not-allowed opacity-70'
                    }`}
                  >
                    {canClaim ? `Claim for ${cost} Points` : `Need ${cost - pts.availablePoints} more pt(s)`}
                  </MagneticButton>
                </div>
              )
            })}
          </div>
        </div>

        {/* Policy Locks & Vouchers */}
        <div className="space-y-6">
          {/* Policy Lock Card */}
          <div className="card-surface rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-4 h-4 text-rose-500" />
              <h3 className="text-sm font-bold text-ink">Not Claimable (Policy Lock)</h3>
            </div>
            <div className="space-y-2.5">
              {NON_CLAIMABLE_ITEMS.map((item) => (
                <div key={item.name} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <p className="text-xs font-bold text-ink">{item.name}</p>
                  <p className="text-[11px] text-ink-muted mt-0.5">{item.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Claimed Vouchers */}
          <div className="card-surface rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Ticket className="w-4 h-4 text-accent" />
              <h3 className="text-sm font-bold text-ink">Your Snack / Tiffin Vouchers</h3>
            </div>
            {pts.myClaims.length === 0 ? (
              <p className="text-xs text-ink-muted py-4 text-center">
                No vouchers claimed yet. Collect {cost} points to unlock one!
              </p>
            ) : (
              <div className="space-y-2.5">
                {pts.myClaims.map((c) => (
                  <div key={c.id} className="p-3 rounded-xl card-elevated flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-ink truncate">{c.name}</p>
                      <p className="text-[11px] text-ink-muted mt-0.5">
                        {formatShortDate(c.date)} · {c.pointsSpent} pts
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-accent-soft text-accent border border-accent-border">
                      {c.code}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Points Earned Ledger */}
      <div className="card-surface rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-ink">Rebate Points Ledger</h3>
            <p className="text-xs text-ink-muted">Only skipped Paneer &amp; Non-Veg meals appear as point credits.</p>
          </div>
          <span className="text-xs font-mono text-ink-muted">{pts.eligibleItems.length} special skips</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-elevated text-[10px] font-mono uppercase tracking-wider text-ink-muted border-b border-line">
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Meal</th>
                <th className="px-5 py-3 font-semibold">Special Type</th>
                <th className="px-5 py-3 font-semibold">Dish</th>
                <th className="px-5 py-3 font-semibold text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pts.eligibleItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-ink-muted text-sm">
                    No Paneer or Non-Veg meals skipped yet.
                  </td>
                </tr>
              ) : (
                pts.eligibleItems.map((item, idx) => (
                  <tr key={`${item.date}-${item.meal}-${idx}`} className="hover:bg-elevated transition-colors">
                    <td className="px-5 py-3.5 font-medium text-ink whitespace-nowrap">
                      {formatDayName(item.date)}, {formatShortDate(item.date)}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${MEAL_CONFIG[item.meal].bgClass}`}>
                        {MEAL_CONFIG[item.meal].label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${DIET_BADGES[item.dietType].className}`}>
                        {DIET_BADGES[item.dietType].label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-ink-secondary max-w-xs truncate">
                      {item.itemLabel}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-bold text-accent tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> +{item.points} pt
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
