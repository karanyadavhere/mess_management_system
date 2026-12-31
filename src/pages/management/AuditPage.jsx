import { useApp } from '../../context/AppContext'

export default function AuditPage() {
  const { auditLogs } = useApp()

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-semibold text-ink">Audit Logs</h1>
        <p className="text-xs text-ink-muted mt-0.5">Live record of recent portal actions.</p>
      </div>

      <div className="glass rounded-2xl overflow-hidden divide-y divide-[var(--glass-border)]">
        {auditLogs.map((log) => (
          <div key={log.id} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono font-medium text-accent shrink-0">@{log.actor}</span>
              <span className="text-ink-secondary truncate">{log.action}</span>
            </div>
            <span className="font-mono text-[11px] text-ink-muted shrink-0">{log.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
