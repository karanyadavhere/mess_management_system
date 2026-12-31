import { useState } from 'react'
import { ArrowLeft, ArrowRight, GraduationCap, KeyRound, Settings2, ShieldCheck, User } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { PORTAL_PRESETS } from '../data/storeData'
import MagneticButton from '../components/MagneticButton'
import ThemeToggle from '../components/ThemeToggle'

const META = {
  student: {
    title: 'Student Login',
    subtitle: 'View face-scan logs, rebate points, feedback, and polls.',
    icon: GraduationCap,
  },
  authority: {
    title: 'Authority Login',
    subtitle: 'Monitor turnout, record waste logs, and redeem vouchers.',
    icon: ShieldCheck,
  },
  management: {
    title: 'Management Login',
    subtitle: 'Configure policies, manage accounts, and view audit logs.',
    icon: Settings2,
  },
}

export default function PortalLogin({ role, onNavigate }) {
  const { login } = useApp()
  const info = META[role] || META.student
  const preset = PORTAL_PRESETS[role] || PORTAL_PRESETS.student
  const Icon = info.icon

  const [username, setUsername] = useState('')
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim()) {
      setError('Enter a username to sign in.')
      return
    }
    setError('')
    login(username.trim(), role)
  }

  const fillDemo = () => {
    setUsername(preset.username)
    setPasscode(preset.passcode)
    setError('')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="glass-strong sticky top-0 z-20 border-x-0 border-t-0">
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          <button
            onClick={() => onNavigate('#/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All portals
          </button>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm glass rounded-2xl p-6 sm:p-7 animate-fade-in">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-accent border border-[var(--accent-border)] flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>

          <h1 className="mt-4 text-lg font-semibold text-ink">{info.title}</h1>
          <p className="mt-1 text-xs text-ink-muted">{info.subtitle}</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-[11px] font-medium text-ink-muted mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={preset.username}
                  className="glass-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-ink-muted mb-1.5">
                Passcode
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="••••••••"
                  className="glass-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm font-mono"
                />
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

            <MagneticButton
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              Sign in <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </form>

          <div className="mt-5 pt-4 border-t border-[var(--glass-border)] flex items-center justify-between gap-2 text-xs">
            <span className="text-ink-muted font-mono truncate">{preset.username}</span>
            <button
              type="button"
              onClick={fillDemo}
              className="text-accent font-medium hover:underline shrink-0"
            >
              Use demo
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
