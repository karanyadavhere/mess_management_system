export default function StatTile({ icon: Icon, label, value, hint }) {
  return (
    <div className="glass rounded-2xl p-4 sm:p-5 transition-colors hover:border-[var(--glass-border-strong)]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
          {label}
        </span>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-accent flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <p className="mt-3 text-2xl font-semibold text-ink tabular-nums tracking-tight">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  )
}
