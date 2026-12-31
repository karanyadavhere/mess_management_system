import { useEffect, useState } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import AppShell from './components/AppShell'
import PortalHub from './pages/PortalHub'
import PortalLogin from './pages/PortalLogin'
import PolicyPage from './pages/shared/PolicyPage'
import CommunityPage from './pages/shared/CommunityPage'
import StudentHome from './pages/student/StudentHome'
import AttendanceLog from './pages/student/AttendanceLog'
import RewardsView from './pages/student/RewardsView'
import FeedbackView from './pages/student/FeedbackView'
import TurnoutView from './pages/authority/TurnoutView'
import DailyLogs from './pages/authority/DailyLogs'
import TrendsPage from './pages/authority/TrendsPage'
import StudentsPage from './pages/authority/StudentsPage'
import MgmtOverview from './pages/management/MgmtOverview'
import AccountsPage from './pages/management/AccountsPage'
import AuditPage from './pages/management/AuditPage'

function WorkspaceRouter() {
  const { role, activePage } = useApp()

  if (activePage === 'policy') return <PolicyPage />
  if (activePage === 'community') return <CommunityPage />

  if (role === 'student') {
    if (activePage === 'attendance') return <AttendanceLog />
    if (activePage === 'rewards') return <RewardsView />
    if (activePage === 'feedback') return <FeedbackView />
    return <StudentHome />
  }

  if (role === 'authority') {
    if (activePage === 'logs') return <DailyLogs />
    if (activePage === 'trends') return <TrendsPage />
    if (activePage === 'students') return <StudentsPage />
    return <TurnoutView />
  }

  if (activePage === 'accounts') return <AccountsPage />
  if (activePage === 'audit') return <AuditPage />
  return <MgmtOverview />
}

function AppRouter() {
  const { session } = useApp()
  const [hash, setHash] = useState(() => window.location.hash || '#/')

  useEffect(() => {
    const onHash = () => setHash(window.location.hash || '#/')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (target) => {
    window.location.hash = target
    setHash(target)
  }

  if (!session) {
    if (hash === '#/student-login') return <PortalLogin role="student" onNavigate={navigate} />
    if (hash === '#/authority-login') return <PortalLogin role="authority" onNavigate={navigate} />
    if (hash === '#/management-login') return <PortalLogin role="management" onNavigate={navigate} />
    if (hash === '#/policy') return <PolicyPage standalone onBack={() => navigate('#/')} />
    return <PortalHub onNavigate={navigate} />
  }

  return (
    <AppShell>
      <WorkspaceRouter />
    </AppShell>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  )
}
