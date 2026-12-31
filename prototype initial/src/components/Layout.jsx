import { useState } from 'react'
import {
  AlertTriangle,
  Award,
  Bell,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  GraduationCap,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  RotateCcw,
  ScanFace,
  Settings2,
  ShieldCheck,
  TrendingDown,
  Users,
  Vote,
  X,
} from 'lucide-react'
import { useMess } from '../context/MessContext'
import NotificationDrawer, { FeedbackModal } from './NotificationDrawer'
import ThemeSwitcher from './ThemeSwitcher'

const STUDENT_NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'attendance', label: 'Face-Scan Log', icon: ScanFace },
  { id: 'rebate', label: 'Rebate Points', icon: Award },
  { id: 'feedback', label: 'Meal Feedback', icon: MessageSquareText },
  { id: 'community', label: 'Complaints & Polls', icon: Vote },
]

const AUTHORITY_NAV = [
  { id: 'headcount', label: 'Face-Scan Turnout', icon: ChefHat },
  { id: 'daily-logs', label: 'Daily Logs', icon: ClipboardList },
  { id: 'trends', label: 'Waste Trends', icon: TrendingDown },
  { id: 'students', label: 'Student Records', icon: Users },
  { id: 'community', label: 'Complaints & Polls', icon: Vote },
]

const MANAGEMENT_NAV = [
  { id: 'mgmt-overview', label: 'Governance & Policy', icon: Settings2 },
  { id: 'headcount', label: 'Face-Scan Turnout', icon: ChefHat },
  { id: 'trends', label: 'Waste Trends', icon: TrendingDown },
  { id: 'community', label: 'Complaints & Polls', icon: Vote },
]

export default function Layout({ children }) {
  const {
    session,
    role,
    activePage,
    switchRoleQuick,
    logout,
    setActivePage,
    pendingNotificationsCount,
    resetDemoData,
    toast,
  } = useMess()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [activeReviewNotif, setActiveReviewNotif] = useState(null)

  const navItems =
    role === 'management'
      ? MANAGEMENT_NAV
      : role === 'authority'
      ? AUTHORITY_NAV
      : STUDENT_NAV

  const handleNavClick = (id) => {
    setActivePage(id)
    setMobileMenuOpen(false)
  }

  const RoleIcon =
    role === 'management' ? Settings2 : role === 'authority' ? ShieldCheck : GraduationCap
  const roleLabel =
    role === 'management'
      ? 'Web Managers'
      : role === 'authority'
      ? 'Authority Portal'
      : 'Student Portal'

  return (
    <div className="min-h-screen bg-app text-ink flex flex-col lg:flex-row">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-20 h-screen w-64 bg-surface border-r border-line flex flex-col transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand */}
        <div className="h-16 px-5 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent text-accent-fg flex items-center justify-center shadow-sm">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-ink leading-none">
                MessMate
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-widest text-ink-muted mt-1">
                Dining OS
              </p>
            </div>
          </div>
          <button
            className="lg:hidden p-1.5 text-ink-muted hover:text-ink"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User & Role Badge */}
        <div className="px-4 pt-4 pb-2">
          <div className="rounded-2xl p-3.5 border border-accent-border bg-accent-soft">
            <div className="flex items-center gap-2">
              <RoleIcon className="w-4 h-4 text-accent shrink-0" />
              <span className="text-xs font-bold text-ink">{roleLabel}</span>
            </div>
            <p className="mt-1 text-[11px] font-mono text-ink-secondary truncate">
              @{session?.username}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.id
            const showBadge = item.id === 'feedback' && pendingNotificationsCount > 0

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-accent text-accent-fg shadow-sm'
                    : 'text-ink-secondary hover:bg-elevated hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </span>
                {showBadge && (
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white/25 text-white' : 'bg-amber-500/20 text-amber-500'
                    }`}
                  >
                    {pendingNotificationsCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-line space-y-1.5">
          <button
            onClick={resetDemoData}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-ink-secondary hover:text-ink hover:bg-elevated rounded-xl transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 h-16 bg-surface/85 backdrop-blur-md border-b border-line px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-xl text-ink-secondary hover:bg-elevated"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-mono text-ink-muted">
                {new Date().toLocaleDateString('en-IN', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* 3-Role Switcher Pill */}
            <div className="bg-elevated p-1 rounded-xl border border-line flex items-center">
              {[
                { id: 'student', label: 'Student', icon: GraduationCap },
                { id: 'authority', label: 'Authority', icon: ShieldCheck },
                { id: 'management', label: 'Manage', icon: Settings2 },
              ].map((r) => {
                const Icon = r.icon
                const active = role === r.id
                return (
                  <button
                    key={r.id}
                    onClick={() => switchRoleQuick(r.id)}
                    className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      active
                        ? 'bg-accent text-accent-fg shadow-sm'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">{r.label}</span>
                  </button>
                )
              })}
            </div>

            <ThemeSwitcher compact />

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative p-2.5 rounded-xl bg-elevated border border-line hover:bg-muted text-ink-secondary transition-colors"
                aria-label="Meal notifications"
              >
                <Bell className="w-4 h-4" />
                {pendingNotificationsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-mono font-bold flex items-center justify-center ring-2 ring-surface">
                    {pendingNotificationsCount}
                  </span>
                )}
              </button>
              <NotificationDrawer
                open={notifOpen}
                onClose={() => setNotifOpen(false)}
                onReview={(notif) => setActiveReviewNotif(notif)}
              />
            </div>
          </div>
        </header>

        {/* Page View */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Post-Meal Review Modal */}
      {activeReviewNotif && (
        <FeedbackModal
          notification={activeReviewNotif}
          onClose={() => setActiveReviewNotif(null)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-slide-in">
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-card border border-line bg-surface text-ink text-sm font-medium">
            {toast.tone === 'amber' ? (
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            ) : toast.tone === 'info' ? (
              <Info className="w-4 h-4 text-sky-500 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  )
}
