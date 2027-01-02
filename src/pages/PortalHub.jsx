import { ArrowRight, BookOpen, ChefHat, GraduationCap, Settings2, ShieldCheck } from 'lucide-react'
import MagneticButton from '../components/MagneticButton'
import ThemeToggle from '../components/ThemeToggle'
import MagicBentoCard from '../components/MagicBentoCard'

const PORTALS = [
  {
    id: 'student',
    hash: '#/student-login',
    title: 'Student Portal',
    desc: 'Face-scan attendance, points & snacks, meal feedback, polls.',
    icon: GraduationCap,
  },
  {
    id: 'authority',
    hash: '#/authority-login',
    title: 'Authority Portal',
    desc: 'Turnout counts, daily waste logs, trends, voucher redemption.',
    icon: ShieldCheck,
  },
  {
    id: 'management',
    hash: '#/management-login',
    title: 'Management Portal',
    desc: 'System settings, policy controls, user accounts, audit logs.',
    icon: Settings2,
  },
]

export default function PortalHub({ onNavigate }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal Glass Header */}
      <header className="glass-strong sticky top-0 z-20 border-x-0 border-t-0">
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent text-accent-fg flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-ink">
              Mess Management System
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('#/policy')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-subtle hover:bg-[var(--glass-hover-bg)] text-xs font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-accent" />
              <span className="hidden sm:inline">Rebate Policy</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content — Minimal, no large quotes */}
      <main className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-4xl animate-fade-in">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-ink tracking-tight">
              Select a login portal
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">
              Sign in with your role credentials to continue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PORTALS.map((portal) => {
              const Icon = portal.icon
              return (
                <MagicBentoCard key={portal.id} className="rounded-2xl" particleCount={12} spotlightRadius={280}>
                  <div className="p-6 h-full flex flex-col justify-between gap-6">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-accent border border-[var(--accent-border)] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="mt-4 text-base font-semibold text-ink">
                        {portal.title}
                      </h2>
                      <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">
                        {portal.desc}
                      </p>
                    </div>

                    <MagneticButton
                      showArrow
                      onClick={() => onNavigate(portal.hash)}
                      className="w-full py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold inline-flex items-center justify-center gap-2"
                    >
                      Open Portal
                    </MagneticButton>
                  </div>
                </MagicBentoCard>
              )
            })}
          </div>

          <div className="mt-8 flex items-center justify-between text-xs text-ink-muted">
            <span>Hostel Mess · Face-scan &amp; points system</span>
            <button
              onClick={() => onNavigate('#/policy')}
              className="text-accent hover:underline font-medium"
            >
              Read rebate policy →
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
