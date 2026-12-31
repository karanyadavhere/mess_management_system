export default function StatCard({ icon: Icon, label, value, subtext, tone = 'accent', badge }) {
  const toneStyles = {
    accent: 'bg-accent-soft text-accent border-accent-border',
    teal: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/25',
    amber: 'bg-amber-500/10 text-amber-500 border-amber-500/25',
    rose: 'bg-rose-500/10 text-rose-500 border-rose-500/25',
    indigo: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/25',
    slate: 'bg-muted text-ink-secondary border-line',
  }

  return (
    <div className="card-surface rounded-2xl p-5 hover:shadow-card transition-all">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
            toneStyles[tone] || toneStyles.accent
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        {badge && (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-muted text-ink-secondary border border-line">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-[11px] font-semibold text-ink-muted uppercase tracking-[0.08em]">
          {label}
        </p>
        <p className="mt-1 text-2xl font-bold text-ink tabular-nums tracking-tight">
          {value}
        </p>
        {subtext && <p className="mt-1 text-xs text-ink-muted">{subtext}</p>}
      </div>
    </div>
  )
}
