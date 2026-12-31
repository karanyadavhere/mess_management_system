import { MessProvider, useMess } from './context/MessContext'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import StudentOverview from './pages/student/StudentOverview'
import MealAttendance from './pages/student/MealAttendance'
import RebateTracker from './pages/student/RebateTracker'
import MealFeedback from './pages/student/MealFeedback'
import HeadcountView from './pages/authority/HeadcountView'
import DailyLogsView from './pages/authority/DailyLogsView'
import TrendsView from './pages/authority/TrendsView'
import StudentRecordsView from './pages/authority/StudentRecordsView'
import ManagementDashboard from './pages/management/ManagementDashboard'
import ComplaintsPolls from './pages/shared/ComplaintsPolls'

function PageRouter() {
  const { role, activePage } = useMess()

  if (activePage === 'community') {
    return <ComplaintsPolls />
  }

  if (role === 'student') {
    switch (activePage) {
      case 'attendance':
        return <MealAttendance />
      case 'rebate':
        return <RebateTracker />
      case 'feedback':
        return <MealFeedback />
      case 'overview':
      default:
        return <StudentOverview />
    }
  }

  if (role === 'management') {
    switch (activePage) {
      case 'headcount':
        return <HeadcountView />
      case 'trends':
        return <TrendsView />
      case 'mgmt-overview':
      default:
        return <ManagementDashboard />
    }
  }

  // Authority views
  switch (activePage) {
    case 'daily-logs':
      return <DailyLogsView />
    case 'trends':
      return <TrendsView />
    case 'students':
      return <StudentRecordsView />
    case 'headcount':
    default:
      return <HeadcountView />
  }
}

function AppGate() {
  const { session } = useMess()

  if (!session) {
    return <LoginPage />
  }

  return (
    <Layout>
      <PageRouter />
    </Layout>
  )
}

export default function App() {
  return (
    <MessProvider>
      <AppGate />
    </MessProvider>
  )
}
