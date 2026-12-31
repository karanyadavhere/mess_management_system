import { useState } from 'react'
import {
  ArrowRight,
  Award,
  ChefHat,
  GraduationCap,
  KeyRound,
  Settings2,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react'
import { useMess } from '../context/MessContext'
import { DEMO_CREDENTIALS } from '../data/mockData'
import MagneticButton from '../components/MagneticButton'
import ThemeSwitcher from '../components/ThemeSwitcher'

const ROLE_OPTIONS = [
  {
    id: 'student',
    label: 'Student',
    subtitle: 'Skip meals, earn points & vote',
    icon: GraduationCap,
  },
  {
    id: 'authority',
    label: 'Authority',
    subtitle: 'Headcount, cooking logs & trends',
    icon: ShieldCheck,
  },
  {
    id: 'management',
    label: 'Management',
    subtitle: 'Web managers, policy & audit',
    icon: Settings2,
  },
]

export default function LoginPage() {
  const { login } = useMess()
  const [selectedRole, setSelectedRole] = useState('student')
  const [username, setUsername] = useState('aarav.sharma')
  const [passcode, setPasscode] = useState('student123')
  const [error, setError] = useState('')

  const handleSelectRole = (roleId) => {
    setSelectedRole(roleId)
    const preset = DEMO_CREDENTIALS.find((c) => c.role === roleId)
    if (preset) {
      setUsername(preset.username)
      setPasscode(preset.code)
    }
    setError('')
  }

  const handleQuickFill = (cred) => {
    setSelectedRole(cred.role)
    setUsername(cred.username)
    setPasscode(cred.code)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim()) {
      setError('Please enter a username to continue.')
      return
    }
    login(username.trim(), selectedRole)
  }

  return (
    <div className="min-h-screen bg-app text-ink flex flex-col">
      {/* Top Bar */}
      <header className="px-6 sm:px-10 h-16 flex items-center justify-between border-b border-line bg-surface/70 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent text-accent-fg flex items-center justify-center shadow-sm">
            <ChefHat className="w-5 h-5" />
          </div>
          <div>
            <span className="text-base font-extrabold tracking-tight text-ink">MessMate</span>
            <span className="ml-2 text-[11px] font-mono uppercase tracking-widest text-ink-muted hidden sm:inline">
              Hostel Dining OS
            </span>
          </div>
        </div>
        <ThemeSwitcher />
      </header>

      {/* Main Split Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 max-w-6xl w-full mx-auto px-6 py-10 lg:py-16 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Hero */}
        <div className="lg:col-span-6 space-y-7 animate-fade-up">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] px-3 py-1.5 rounded-full bg-accent-soft text-accent border border-accent-border">
            <Sparkles className="w-3.5 h-3.5" /> Prototype Portal · Role-Based Access
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-ink">
            Precision cooking, <span className="italic text-accent">zero waste</span>, and fair point rebates.
          </h1>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-lg">
            A unified dining platform connecting students, mess authorities, and web managers. Enter any username to explore your role workspace.
          </p>

          {/* Policy Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div className="card-surface rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-ink">
                <Award className="w-4 h-4 text-accent" />
                Points-Only Rebate Policy
              </div>
              <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                Skip <strong className="text-ink">Paneer</strong> or <strong className="text-ink">Non-Veg</strong> meals to earn <strong className="text-ink">+1 pt</strong>. Regular veg skips still refine kitchen headcount.
              </p>
            </div>

            <div className="card-surface rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-ink">
                <ChefHat className="w-4 h-4 text-accent" />
                4 Rebates = 1 Snack / Tiffin
              </div>
              <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                Redeem <strong className="text-ink">4 points</strong> exclusively for eligible Snacks &amp; Tiffins — nothing more, zero cash payouts.
              </p>
            </div>
          </div>
        </div>

        {/* Right Sign-in Card */}
        <div className="lg:col-span-6 animate-fade-up">
          <div className="card-surface rounded-3xl p-6 sm:p-8 shadow-card">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-ink">Sign in to MessMate</h2>
              <p className="text-xs text-ink-muted mt-1">
                Prototype credentials: choose a role and enter any username.
              </p>
            </div>

            {/* Role Selector */}
            <div className="grid grid-cols-3 gap-2.5 mb-6">
              {ROLE_OPTIONS.map((r) => {
                const Icon = r.icon
                const active = selectedRole === r.id
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectRole(r.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      active
                        ? 'bg-accent-soft border-accent-border ring-1 ring-accent-border'
                        : 'bg-elevated border-line hover:border-line-strong'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mb-2 ${active ? 'text-accent' : 'text-ink-muted'}`} />
                    <p className={`text-xs font-bold ${active ? 'text-ink' : 'text-ink-secondary'}`}>
                      {r.label}
                    </p>
                    <p className="text-[10px] text-ink-muted mt-0.5 leading-snug hidden sm:block">
                      {r.subtitle}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username (e.g. aarav.sharma)"
                    className="input-field w-full rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                  Prototype Passcode
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Any passcode for prototype"
                    className="input-field w-full rounded-xl pl-10 pr-4 py-2.5 text-sm font-mono"
                  />
                </div>
              </div>

              {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

              <MagneticButton
                type="submit"
                className="w-full py-3 px-5 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-sm font-bold shadow-glow flex items-center justify-center gap-2"
              >
                <span>Enter {ROLE_OPTIONS.find((r) => r.id === selectedRole)?.label} Portal</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </form>

            {/* Quick-fill Demo Credentials */}
            <div className="mt-6 pt-5 border-t border-line">
              <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-ink-muted mb-2.5">
                Quick-Fill Prototype Accounts
              </p>
              <div className="flex flex-wrap gap-2">
                {DEMO_CREDENTIALS.map((cred) => (
                  <button
                    key={cred.role}
                    type="button"
                    onClick={() => handleQuickFill(cred)}
                    className="text-xs px-3 py-1.5 rounded-xl bg-elevated border border-line hover:border-accent-border text-ink-secondary hover:text-ink transition-colors font-mono"
                  >
                    <span className="font-semibold text-accent">{cred.label}:</span> {cred.username}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
