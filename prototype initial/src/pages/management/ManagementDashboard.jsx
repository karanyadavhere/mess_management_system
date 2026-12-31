import { useState } from 'react'
import {
  Activity,
  Award,
  Magnet,
  Moon,
  Palette,
  Plus,
  RotateCcw,
  Settings2,
  Shield,
  Sliders,
  Sun,
  Trash2,
  Users,
} from 'lucide-react'
import { useMess } from '../../context/MessContext'
import StatCard from '../../components/StatCard'
import MagneticButton from '../../components/MagneticButton'

export default function ManagementDashboard() {
  const {
    session,
    policy,
    updatePolicy,
    accounts,
    addAccount,
    toggleAccountStatus,
    removeAccount,
    auditLogs,
    theme,
    setTheme,
    magneticEnabled,
    toggleMagnetic,
    feedbackPromptsEnabled,
    toggleFeedbackPrompts,
    resetDemoData,
    claimedRewards,
  } = useMess()

  const [newUsername, setNewUsername] = useState('')
  const [newRole, setNewRole] = useState('student')
  const [newDept, setNewDept] = useState('')

  const handleAddAccount = (e) => {
    e.preventDefault()
    if (!newUsername.trim()) return
    addAccount({ username: newUsername, role: newRole, department: newDept })
    setNewUsername('')
    setNewDept('')
  }

  const toggleDietEligibility = (diet) => {
    const exists = policy.eligibleDietTypes.includes(diet)
    const next = exists
      ? policy.eligibleDietTypes.filter((d) => d !== diet)
      : [...policy.eligibleDietTypes, diet]
    if (next.length === 0) return
    updatePolicy({ eligibleDietTypes: next })
  }

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header Banner */}
      <div className="bg-accent hero-mesh rounded-3xl p-6 sm:p-8 text-accent-fg shadow-card">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] bg-white/15 px-3 py-1 rounded-full">
          <Settings2 className="w-3.5 h-3.5" /> Web Managers Console · @{session?.username}
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl tracking-tight">
          Platform Governance &amp; Policy Control
        </h2>
        <p className="mt-1.5 text-sm opacity-90 max-w-2xl">
          Configure the points-only rebate policy, manage Student / Authority / Management credentials, customize site themes, and monitor live audit logs.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Provisioned Accounts"
          value={accounts.length}
          subtext={`${accounts.filter((a) => a.status === 'Active').length} active across 3 roles`}
          tone="accent"
        />
        <StatCard
          icon={Award}
          label="Tiffin Claim Rule"
          value={`${policy.pointsForSnackTiffin} pts = 1`}
          subtext="Snack or Tiffin (nothing more)"
          tone="amber"
        />
        <StatCard
          icon={Activity}
          label="Vouchers Issued"
          value={claimedRewards.length}
          subtext="Points-only snack redemptions"
          tone="indigo"
        />
        <StatCard
          icon={Magnet}
          label="Magnetic Buttons"
          value={magneticEnabled ? 'Active' : 'Off'}
          subtext={`Mode: ${theme === 'dark' ? 'Dark' : 'Light'}`}
          tone="teal"
        />
      </div>

      {/* Policy + Platform Experience Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rebate Policy Config */}
        <div className="card-surface rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-accent" />
              <h3 className="text-base font-bold text-ink">Rebate Points Policy</h3>
            </div>
            <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-accent-soft text-accent border border-accent-border">
              No Cash Rule
            </span>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl card-elevated flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink">Points per Eligible Skip</p>
                <p className="text-xs text-ink-muted">Awarded when skipping Paneer / Non-Veg meals</p>
              </div>
              <div className="flex items-center gap-2">
                {[1, 2].map((val) => (
                  <button
                    key={val}
                    onClick={() => updatePolicy({ pointsPerSpecialSkip: val })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                      policy.pointsPerSpecialSkip === val
                        ? 'bg-accent text-accent-fg border-accent'
                        : 'bg-surface text-ink-secondary border-line'
                    }`}
                  >
                    +{val} pt
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl card-elevated flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink">Points for 1 Snack / Tiffin</p>
                <p className="text-xs text-ink-muted">Strict cap: 4 rebates = 1 snack or tiffin</p>
              </div>
              <div className="flex items-center gap-2">
                {[4, 5, 6].map((val) => (
                  <button
                    key={val}
                    onClick={() => updatePolicy({ pointsForSnackTiffin: val })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                      policy.pointsForSnackTiffin === val
                        ? 'bg-accent text-accent-fg border-accent'
                        : 'bg-surface text-ink-secondary border-line'
                    }`}
                  >
                    {val} pts
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl card-elevated">
              <p className="text-sm font-semibold text-ink mb-2">Eligible Meal Types</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'paneer', label: 'Paneer Special' },
                  { id: 'nonveg', label: 'Non-Veg Special' },
                ].map((d) => {
                  const active = policy.eligibleDietTypes.includes(d.id)
                  return (
                    <button
                      key={d.id}
                      onClick={() => toggleDietEligibility(d.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-accent text-accent-fg border-accent'
                          : 'bg-surface text-ink-muted border-line'
                      }`}
                    >
                      {active ? '✓ ' : ''}{d.label}
                    </button>
                  )
                })}
                <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-muted text-ink-muted border border-line cursor-not-allowed">
                  Regular Veg (Locked: 0 pts)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Theme & UX Controls */}
        <div className="card-surface rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-accent" />
            <h3 className="text-base font-bold text-ink">Theme &amp; Interactive Controls</h3>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink-secondary mb-2.5">Appearance Mode</p>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'light', label: 'Light Mode', desc: 'Warm ivory & forest', icon: Sun },
                { id: 'dark', label: 'Dark Mode', desc: 'Deep slate & emerald', icon: Moon },
              ].map((t) => {
                const active = theme === t.id
                const ModeIcon = t.icon
                return (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                      active
                        ? 'bg-accent-soft border-accent-border ring-1 ring-accent-border'
                        : 'card-elevated hover:border-line-strong'
                    }`}
                  >
                    <ModeIcon className={`w-4 h-4 shrink-0 ${active ? 'text-accent' : 'text-ink-muted'}`} />
                    <div>
                      <p className="text-xs font-bold text-ink">{t.label}</p>
                      <p className="text-[10px] text-ink-muted">{t.desc}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="p-3.5 rounded-xl card-elevated flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">Magnetic Button Physics</p>
                <p className="text-xs text-ink-muted">Subtle cursor-tracking pull on primary CTAs</p>
              </div>
              <button
                onClick={toggleMagnetic}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  magneticEnabled
                    ? 'bg-accent text-accent-fg'
                    : 'bg-muted text-ink-muted'
                }`}
              >
                {magneticEnabled ? 'Enabled' : 'Disabled'}
              </button>
            </div>

            <div className="p-3.5 rounded-xl card-elevated flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">Post-Meal Review Prompts</p>
                <p className="text-xs text-ink-muted">Notify students after each meal ends</p>
              </div>
              <button
                onClick={toggleFeedbackPrompts}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  feedbackPromptsEnabled
                    ? 'bg-accent text-accent-fg'
                    : 'bg-muted text-ink-muted'
                }`}
              >
                {feedbackPromptsEnabled ? 'Active' : 'Paused'}
              </button>
            </div>
          </div>

          <div className="pt-1 flex justify-end">
            <MagneticButton
              onClick={resetDemoData}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500/15 text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Prototype Data
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Account Provisioning + Audit Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Accounts Table */}
        <div className="lg:col-span-7 card-surface rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-line flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-accent" />
              <h3 className="text-base font-bold text-ink">Role Credentials &amp; Access</h3>
            </div>
            <span className="text-xs font-mono text-ink-muted">{accounts.length} accounts</span>
          </div>

          {/* Quick Add Account */}
          <form onSubmit={handleAddAccount} className="p-4 border-b border-line bg-elevated grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <input
              required
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="Username"
              className="input-field rounded-xl px-3 py-2 text-xs"
            />
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="input-field rounded-xl px-3 py-2 text-xs"
            >
              <option value="student">Student</option>
              <option value="authority">Authority</option>
              <option value="management">Management</option>
            </select>
            <input
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
              placeholder="Block / Dept"
              className="input-field rounded-xl px-3 py-2 text-xs"
            />
            <MagneticButton
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" /> Provision
            </MagneticButton>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-elevated text-[10px] font-mono uppercase tracking-wider text-ink-muted border-b border-line">
                  <th className="px-4 py-2.5">Username</th>
                  <th className="px-4 py-2.5">Role</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {accounts.map((acc) => (
                  <tr key={acc.id} className="hover:bg-elevated transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-mono text-xs font-bold text-ink">{acc.username}</p>
                      <p className="text-[11px] text-ink-muted">{acc.department}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full bg-muted text-ink-secondary">
                        {acc.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleAccountStatus(acc.id)}
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          acc.status === 'Active'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-rose-500/15 text-rose-500'
                        }`}
                      >
                        {acc.status}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => removeAccount(acc.id)}
                        className="p-1.5 text-ink-muted hover:text-rose-500 rounded-lg transition-colors"
                        title="Remove account"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Audit Log */}
        <div className="lg:col-span-5 card-surface rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-line flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent" />
              <h3 className="text-base font-bold text-ink">System Audit Log</h3>
            </div>
            <span className="text-[10px] font-mono uppercase text-ink-muted">Live Stream</span>
          </div>
          <div className="divide-y divide-line max-h-[380px] overflow-y-auto">
            {auditLogs.map((log) => (
              <div key={log.id} className="px-5 py-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-accent">@{log.actor}</span>
                  <span className="font-mono text-[10px] text-ink-muted">{log.time}</span>
                </div>
                <p className="text-ink-secondary mt-1">{log.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
