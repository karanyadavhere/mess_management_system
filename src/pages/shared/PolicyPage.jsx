import { ArrowLeft, Award, Coffee, Lock, ScanFace } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { DIET_META, SNACK_CATALOG, WEEKLY_MENU } from '../../data/storeData'
import ThemeToggle from '../../components/ThemeToggle'
import MagicBentoCard from '../../components/MagicBentoCard'

export default function PolicyPage({ standalone = false, onBack }) {
  const { policy } = useApp()

  const content = (
    <div className="space-y-5 animate-fade-in max-w-4xl">
      <div>
        <h2 className="text-xl font-semibold text-ink">Rebate Policy</h2>
        <p className="mt-1 text-xs text-ink-muted">
          Reference guide for how points are earned, capped, and redeemed.
        </p>
      </div>

      {/* Core Rules */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MagicBentoCard className="rounded-2xl" particleCount={10}>
          <div className="p-5 h-full">
            <ScanFace className="w-4 h-4 text-accent" />
            <h3 className="mt-3 text-sm font-semibold text-ink">Face-Scan Tracking</h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              No pre-skipping is required. Attendance is logged when you scan at the dining counter. Missing a scan automatically records the meal as skipped.
            </p>
          </div>
        </MagicBentoCard>

        <MagicBentoCard className="rounded-2xl" particleCount={10}>
          <div className="p-5 h-full">
            <Award className="w-4 h-4 text-accent" />
            <h3 className="mt-3 text-sm font-semibold text-ink">Eligible Meals Only</h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              Only skipped <strong className="text-ink">Paneer</strong> or <strong className="text-ink">Non-Veg</strong> meals earn <strong className="text-ink">+{policy.pointsPerSpecialSkip} pt</strong>. Regular veg skips still update headcount but grant 0 pts.
            </p>
          </div>
        </MagicBentoCard>

        <MagicBentoCard className="rounded-2xl" particleCount={10}>
          <div className="p-5 h-full">
            <Coffee className="w-4 h-4 text-accent" />
            <h3 className="mt-3 text-sm font-semibold text-ink">Points Cap Rule</h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              Every <strong className="text-ink">{policy.pointsForSnackTiffin} rebate points</strong> redeem for exactly <strong className="text-ink">1 Snack or Tiffin</strong>. Nothing more — no cash, no full-meal refund.
            </p>
          </div>
        </MagicBentoCard>
      </div>

      {/* Non-claimable items */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Lock className="w-4 h-4 text-rose-500" />
          <h3 className="text-sm font-semibold text-ink">Not Eligible for Redemption</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="glass-subtle rounded-xl p-3">
            <p className="font-medium text-ink">Cash / UPI Refund</p>
            <p className="text-ink-muted mt-0.5">Points hold zero cash value.</p>
          </div>
          <div className="glass-subtle rounded-xl p-3">
            <p className="font-medium text-ink">Full Lunch / Dinner</p>
            <p className="text-ink-muted mt-0.5">Only snacks and tiffins allowed.</p>
          </div>
          <div className="glass-subtle rounded-xl p-3">
            <p className="font-medium text-ink">Mess Fee Deduction</p>
            <p className="text-ink-muted mt-0.5">No monthly bill offsets.</p>
          </div>
        </div>
      </div>

      {/* Eligible Snack Catalog */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--glass-border)] flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">Approved Snack &amp; Tiffin Menu</h3>
          <span className="text-[11px] font-mono text-accent">{policy.pointsForSnackTiffin} pts each</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--glass-border)]">
          {SNACK_CATALOG.map((item) => (
            <div key={item.id} className="p-4 bg-[var(--bg-base)]/40">
              <p className="text-xs font-semibold text-ink">{item.name}</p>
              <p className="text-[11px] text-ink-muted mt-0.5">{item.slot}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Diet Eligibility */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[var(--glass-border)]">
          <h3 className="text-sm font-semibold text-ink">Weekly Menu Eligibility</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--glass-border)] text-ink-muted uppercase tracking-wider text-[10px]">
                <th className="px-5 py-2.5">Day</th>
                <th className="px-5 py-2.5">Breakfast</th>
                <th className="px-5 py-2.5">Lunch</th>
                <th className="px-5 py-2.5">Dinner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--glass-border)]">
              {WEEKLY_MENU.map((row) => (
                <tr key={row.day}>
                  <td className="px-5 py-2.5 font-medium text-ink">{row.day}</td>
                  {['breakfast', 'lunch', 'dinner'].map((m) => {
                    const meta = DIET_META[row[m].diet]
                    return (
                      <td key={m} className="px-5 py-2.5">
                        <span className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full border ${meta.badge}`}>
                          {meta.label}
                        </span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  if (!standalone) return content

  return (
    <div className="min-h-screen flex flex-col">
      <header className="glass-strong sticky top-0 z-20 border-x-0 border-t-0">
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to portals
          </button>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 py-8 flex justify-center">
        {content}
      </main>
    </div>
  )
}
