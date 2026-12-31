import { useState } from 'react'
import {
  Activity,
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  ScanFace,
  Settings2,
  TrendingDown,
  Users,
  Vote,
  X,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { MEAL_META } from '../data/storeData'
import ThemeToggle from './ThemeToggle'
import FeedbackModal from './FeedbackModal'

const NAV_MAP = {
  student: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'attendance', label: 'Face-Scan Log', icon: ScanFace },
    { id: 'rewards', label: 'Points & Tiffins', icon: Award },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    { id: 'community', label: 'Complaints & Polls', icon: Vote },
    { id: 'policy', label: 'Rebate Policy', icon: BookOpen },
  ],
  authority: [
    { id: 'turnout', label: 'Turnout & Vouchers', icon: ChefHat },
    { id: 'logs', label: 'Daily Logs', icon: ClipboardList },
    { id: 'trends', label: 'Waste Trends', icon: TrendingDown },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'community', label: 'Complaints & Polls', icon: Vote },
    { id: 'policy', label: 'Rebate Policy', icon: BookOpen },
  ],
  management: [
    { id: 'mgmt-overview', label: 'Overview & Policy', icon: Settings2 },
    { id: 'accounts', label: 'User Accounts', icon: Users },
    { id: 'audit', label: 'Audit Logs', icon: Activity },
    { id: 'community', label: 'Complaints & Polls', icon: Vote },
    { id: 'policy', label: 'Rebate Policy', icon: BookOpen },
  ],
}

export default function AppShell({ children }) {
  const {
    session,
    role,
    activePage,
    setActivePage,
    logout,
    notifications,
    pendingCount,
    dismissNotification,
    toast,
  } = useApp()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [reviewNotif, setReviewNotif] = useState(null)

  const navItems = NAV_MAP[role] || NAV_MAP.student

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/45 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Glass Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-60 glass-strong border-y-0 border-l-0 flex flex-col transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-14 px-4 border-b border-[var(--glass-border)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-accent text-accent-fg flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
            <span className="text-sm font-semibold text-ink tracking-tight">Mess System</span>
          </div>
          <button
            className="lg:hidden p-1 text-ink-muted hover:text-ink"
            onClick={() => setMobileOpen(false)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = activePage === item.id
            const showDot = item.id === 'feedback' && pendingCount > 0

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id)
                  setMobileOpen(false)
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  active
                    ? 'bg-accent text-accent-fg'
                    : 'text-ink-secondary hover:bg-[var(--glass-hover-bg)] hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </span>
                {showDot && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-500">
                    {pendingCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="p-3 border-t border-[var(--glass-border)] space-y-2">
          <div className="px-3 py-2 rounded-xl glass-subtle">
            <p className="text-[10px] uppercase tracking-wider text-ink-muted font-medium">{role}</p>
            <p className="text-xs font-mono text-ink truncate mt-0.5">@{session?.username}</p>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-500 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign out
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-14 glass-strong border-x-0 border-t-0 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded-lg text-ink-secondary hover:text-ink"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-medium text-ink-muted capitalize">
              {navItems.find((n) => n.id === activePage)?.label || activePage}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-xl glass-subtle hover:bg-[var(--glass-hover-bg)] text-ink-secondary hover:text-ink transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {pendingCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-mono flex items-center justify-center">
                    {pendingCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 glass-strong rounded-2xl z-30 overflow-hidden animate-fade-in">
                    <div className="px-4 py-3 border-b border-[var(--glass-border)] text-xs font-semibold text-ink">
                      Meal Alerts
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-[var(--glass-border)]">
                      {notifications.length === 0 ? (
                        <p className="p-5 text-center text-xs text-ink-muted">No alerts</p>
                      ) : (
                        notifications.map((n) => (
                          <div key={n.id} className="p-3.5 text-xs space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-ink">{MEAL_META[n.meal].label}</span>
                              <button
                                onClick={() => dismissNotification(n.id)}
                                className="text-ink-muted hover:text-ink"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-ink-muted">{n.dish}</p>
                            {n.status === 'pending' ? (
                              <button
                                onClick={() => {
                                  setReviewNotif(n)
                                  setNotifOpen(false)
                                }}
                                className="text-accent font-medium hover:underline"
                              >
                                Rate meal →
                              </button>
                            ) : (
                              <span className="text-emerald-500 font-medium">Reviewed</span>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">{children}</main>
      </div>

      {reviewNotif && (
        <FeedbackModal notification={reviewNotif} onClose={() => setReviewNotif(null)} />
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-fade-in">
          <div className="glass-strong rounded-xl px-4 py-2.5 flex items-center gap-2 text-xs font-medium text-ink">
            {toast.tone === 'info' ? (
              <Info className="w-4 h-4 text-sky-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  )
}
