import { Activity, Award, Magnet, RotateCcw, Users } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import StatTile from '../../components/StatTile'
import MagneticButton from '../../components/MagneticButton'

export default function MgmtOverview() {
  const {
    accounts,
    auditLogs,
    vouchers,
    policy,
    updatePolicy,
    magneticEnabled,
    toggleMagnetic,
    resetData,
  } = useApp()

  const toggleDiet = (diet) => {
    const has = policy.eligibleDietTypes.includes(diet)
    const next = has ? policy.eligibleDietTypes.filter((d) => d !== diet) : [...policy.eligibleDietTypes, diet]
    if (!next.length) return
    updatePolicy({ eligibleDietTypes: next })
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-semibold text-ink">System Overview &amp; Policy</h1>
        <p className="text-xs text-ink-muted mt-0.5">Configure platform rules and interactions.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatTile icon={Users} label="Accounts" value={accounts.length} hint={`${accounts.filter((a) => a.status === 'Active').length} active`} />
        <StatTile icon={Award} label="Tiffin Rule" value={`${policy.pointsForSnackTiffin} pts`} hint="Per 1 snack or tiffin" />
        <StatTile icon={Activity} label="Audit Events" value={auditLogs.length} hint="Tracked actions" />
        <StatTile icon={Magnet} label="Magnetic UI" value={magneticEnabled ? 'On' : 'Off'} hint="Cursor button physics" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-ink">Rebate Controls</h2>

          <div className="glass-subtle rounded-xl p-3.5 flex items-center justify-between">
            <span className="text-xs text-ink-secondary">Points per eligible skip</span>
            <div className="flex gap-1.5">
              {[1, 2].map((n) => (
                <button
                  key={n}
                  onClick={() => updatePolicy({ pointsPerSpecialSkip: n })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
                    policy.pointsPerSpecialSkip === n ? 'bg-accent text-accent-fg' : 'glass-subtle text-ink-muted'
                  }`}
                >
                  +{n}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-subtle rounded-xl p-3.5 flex items-center justify-between">
            <span className="text-xs text-ink-secondary">Points for 1 snack/tiffin</span>
            <div className="flex gap-1.5">
              {[4, 5, 6].map((n) => (
                <button
                  key={n}
                  onClick={() => updatePolicy({ pointsForSnackTiffin: n })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
                    policy.pointsForSnackTiffin === n ? 'bg-accent text-accent-fg' : 'glass-subtle text-ink-muted'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-subtle rounded-xl p-3.5 flex items-center justify-between gap-2">
            <span className="text-xs text-ink-secondary">Eligible special meals</span>
            <div className="flex gap-1.5">
              {['paneer', 'nonveg'].map((d) => {
                const active = policy.eligibleDietTypes.includes(d)
                return (
                  <button
                    key={d}
                    onClick={() => toggleDiet(d)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize ${
                      active ? 'bg-accent text-accent-fg' : 'glass-subtle text-ink-muted'
                    }`}
                  >
                    {d === 'nonveg' ? 'Non-Veg' : 'Paneer'}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-ink">Interface &amp; Data</h2>
            <div className="glass-subtle rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-ink">Magnetic buttons</p>
                <p className="text-[11px] text-ink-muted">Subtle cursor pull on primary actions</p>
              </div>
              <button
                onClick={toggleMagnetic}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  magneticEnabled ? 'bg-accent text-accent-fg' : 'glass-subtle text-ink-muted'
                }`}
              >
                {magneticEnabled ? 'On' : 'Off'}
              </button>
            </div>
            <div className="glass-subtle rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-ink">Total vouchers issued</p>
                <p className="text-[11px] text-ink-muted">Points-only snack/tiffin redemptions</p>
              </div>
              <span className="font-mono text-sm font-semibold text-accent">{vouchers.length}</span>
            </div>
          </div>

          <div className="flex justify-end">
            <MagneticButton
              onClick={resetData}
              className="px-3.5 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset demo data
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  )
}
