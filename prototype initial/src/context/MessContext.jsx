import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  BASE_FACE_SCAN_STATS,
  CLAIMABLE_SNACKS,
  DEFAULT_POLICY,
  INITIAL_ACCOUNTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CLAIMED_REWARDS,
  INITIAL_COMPLAINTS_POLLS,
  INITIAL_DAILY_LOGS,
  INITIAL_FEEDBACK_ENTRIES,
  INITIAL_FEEDBACK_NOTIFICATIONS,
  INITIAL_MEAL_ATTENDANCE,
  INITIAL_STUDENTS,
  MEAL_CONFIG,
  TOTAL_REGISTERED_STUDENTS,
  formatTimeNow,
  getMenuForDate,
  getRelativeDate,
} from '../data/mockData'

const STORAGE_KEY = 'messmate_v3_facescan_state'

export const MessContext = createContext(null)

function getInitialState() {
  return {
    session: null,
    activePage: 'overview',
    theme: 'light', // 'light' | 'dark'
    magneticEnabled: true,
    feedbackPromptsEnabled: true,
    policy: DEFAULT_POLICY,
    accounts: INITIAL_ACCOUNTS,
    auditLogs: INITIAL_AUDIT_LOGS,
    mealAttendance: INITIAL_MEAL_ATTENDANCE,
    claimedRewards: INITIAL_CLAIMED_REWARDS,
    dailyLogs: INITIAL_DAILY_LOGS,
    feedbackNotifications: INITIAL_FEEDBACK_NOTIFICATIONS,
    feedbackEntries: INITIAL_FEEDBACK_ENTRIES,
    complaintsPolls: INITIAL_COMPLAINTS_POLLS,
    upvotedIds: ['CP-1'],
    pollVotes: {},
    students: INITIAL_STUDENTS,
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getInitialState()
    const parsed = JSON.parse(raw)
    return {
      ...getInitialState(),
      ...parsed,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      policy: { ...DEFAULT_POLICY, ...(parsed.policy || {}) },
    }
  } catch {
    return getInitialState()
  }
}

function defaultPageForRole(role) {
  if (role === 'authority') return 'headcount'
  if (role === 'management') return 'mgmt-overview'
  return 'overview'
}

export function MessProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore quota errors
    }
  }, [state])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light')
  }, [state.theme])

  const showToast = useCallback((message, tone = 'success') => {
    const id = Date.now() + Math.random()
    setToast({ id, message, tone })
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev))
    }, 3400)
  }, [])

  const appendAudit = (prev, action, actorOverride, roleOverride) => {
    const actor = actorOverride || prev.session?.username || 'system'
    const role = roleOverride || prev.session?.role || 'system'
    const entry = {
      id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      time: formatTimeNow(),
      actor,
      role,
      action,
    }
    return [entry, ...(prev.auditLogs || [])].slice(0, 60)
  }

  // =============================================
  // AUTH ACTIONS
  // =============================================
  const login = useCallback((username, role = 'student') => {
    const cleanName = username.trim()
    if (!cleanName) return false

    setState((prev) => {
      const exists = prev.accounts.some(
        (a) => a.username.toLowerCase() === cleanName.toLowerCase() && a.role === role
      )
      const dept =
        role === 'student'
          ? 'Hostel Resident (Demo)'
          : role === 'authority'
          ? 'Mess Authority'
          : 'Web Manager'

      const nextAccounts = exists
        ? prev.accounts.map((a) =>
            a.username.toLowerCase() === cleanName.toLowerCase() && a.role === role
              ? { ...a, lastLogin: `Today, ${formatTimeNow()}`, status: 'Active' }
              : a
          )
        : [
            {
              id: `ACC-${Date.now()}`,
              username: cleanName,
              role,
              department: dept,
              status: 'Active',
              lastLogin: `Today, ${formatTimeNow()}`,
            },
            ...prev.accounts,
          ]

      const session = {
        username: cleanName,
        role,
        loginAt: formatTimeNow(),
      }

      return {
        ...prev,
        session,
        activePage: defaultPageForRole(role),
        accounts: nextAccounts,
        auditLogs: appendAudit(
          { ...prev, session },
          `Signed in as ${role.toUpperCase()}`,
          cleanName,
          role
        ),
      }
    })

    showToast(`Welcome, ${cleanName}! Signed in as ${role}.`)
    return true
  }, [showToast])

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      auditLogs: prev.session
        ? appendAudit(prev, `Signed out (${prev.session.role})`)
        : prev.auditLogs,
      session: null,
    }))
    showToast('Signed out successfully.', 'info')
  }, [showToast])

  const switchRoleQuick = useCallback((newRole) => {
    setState((prev) => {
      if (!prev.session) return prev
      const updatedSession = { ...prev.session, role: newRole }
      return {
        ...prev,
        session: updatedSession,
        activePage: defaultPageForRole(newRole),
        auditLogs: appendAudit(prev, `Switched workspace view to ${newRole}`, prev.session.username, newRole),
      }
    })
    showToast(`Switched to ${newRole} workspace.`, 'info')
  }, [showToast])

  const setActivePage = useCallback((activePage) => {
    setState((prev) => ({ ...prev, activePage }))
  }, [])

  const setTheme = useCallback((theme) => {
    setState((prev) => ({ ...prev, theme: theme === 'dark' ? 'dark' : 'light' }))
  }, [])

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }))
  }, [])

  const toggleMagnetic = useCallback(() => {
    setState((prev) => {
      const next = !prev.magneticEnabled
      showToast(`Magnetic buttons ${next ? 'enabled' : 'disabled'}.`, 'info')
      return {
        ...prev,
        magneticEnabled: next,
        auditLogs: appendAudit(prev, `${next ? 'Enabled' : 'Disabled'} magnetic button physics`),
      }
    })
  }, [showToast])

  const toggleFeedbackPrompts = useCallback(() => {
    setState((prev) => ({
      ...prev,
      feedbackPromptsEnabled: !prev.feedbackPromptsEnabled,
      auditLogs: appendAudit(
        prev,
        `${!prev.feedbackPromptsEnabled ? 'Enabled' : 'Paused'} post-meal review notifications`
      ),
    }))
  }, [])

  // =============================================
  // FACE-SCAN ATTENDANCE (NO PRE-SKIPPING!)
  // =============================================
  // Demo helper: simulate student scanning face at counter OR marking missed scan
  const simulateFaceScan = useCallback((date, meal) => {
    setState((prev) => {
      const dayEntry = prev.mealAttendance[date] || {}
      const currentStatus = dayEntry[meal]?.status
      const willScan = currentStatus !== 'scanned'

      const nextDay = {
        ...dayEntry,
        [meal]: {
          status: willScan ? 'scanned' : 'skipped',
          scanTime: willScan ? formatTimeNow() : null,
        },
      }

      const menuMeal = getMenuForDate(date)[meal]
      const eligible = prev.policy.eligibleDietTypes.includes(menuMeal.dietType)

      if (willScan) {
        showToast(`Face scan verified for ${MEAL_CONFIG[meal].label} at ${formatTimeNow()}.`, 'info')
      } else {
        showToast(
          eligible
            ? `No face scan for ${MEAL_CONFIG[meal].label} (${menuMeal.dietType}) — +${prev.policy.pointsPerSpecialSkip} rebate pt!`
            : `No face scan for ${MEAL_CONFIG[meal].label} (Veg — 0 pts).`,
          eligible ? 'success' : 'info'
        )
      }

      return {
        ...prev,
        mealAttendance: { ...prev.mealAttendance, [date]: nextDay },
        auditLogs: appendAudit(
          prev,
          willScan
            ? `Face scan recorded for ${MEAL_CONFIG[meal].label} (${date})`
            : `Auto-marked skipped (no face scan) for ${MEAL_CONFIG[meal].label} (${date})`
        ),
      }
    })
  }, [showToast])

  // Derive student's points wallet from missed face scans (status === 'skipped')
  const getRebatePointsSummary = useCallback(() => {
    const eligibleItems = []
    const vegSkippedItems = []
    let earnedPoints = 0
    let mealsScanned = 0

    Object.entries(state.mealAttendance)
      .sort(([a], [b]) => b.localeCompare(a))
      .forEach(([date, meals]) => {
        const menu = getMenuForDate(date)
        ;['breakfast', 'lunch', 'dinner'].forEach((meal) => {
          const rec = meals[meal]
          if (!rec) return
          if (rec.status === 'scanned') {
            mealsScanned += 1
            return
          }
          if (rec.status !== 'skipped') return

          const dietType = menu[meal].dietType
          const itemLabel = menu[meal].item
          const eligible = state.policy.eligibleDietTypes.includes(dietType)

          if (eligible) {
            const pts = state.policy.pointsPerSpecialSkip
            earnedPoints += pts
            eligibleItems.push({ date, meal, dietType, itemLabel, points: pts })
          } else {
            vegSkippedItems.push({ date, meal, dietType, itemLabel, points: 0 })
          }
        })
      })

    const myClaims = state.claimedRewards.filter(
      (c) => !state.session || c.claimedBy === state.session.username || c.claimedBy === 'aarav.sharma'
    )
    const spentPoints = myClaims.reduce((s, c) => s + c.pointsSpent, 0)
    const availablePoints = Math.max(0, earnedPoints - spentPoints)
    const cost = state.policy.pointsForSnackTiffin
    const claimableCount = Math.floor(availablePoints / cost)
    const progressToNext = availablePoints % cost

    return {
      earnedPoints,
      spentPoints,
      availablePoints,
      pointsForSnackTiffin: cost,
      claimableCount,
      progressToNext,
      pointsNeeded: claimableCount > 0 ? 0 : cost - availablePoints,
      eligibleItems,
      vegSkippedItems,
      mealsScanned,
      totalMealsSkipped: eligibleItems.length + vegSkippedItems.length,
      myClaims,
    }
  }, [state.mealAttendance, state.claimedRewards, state.policy, state.session])

  const claimSnackReward = useCallback((snackId) => {
    setState((prev) => {
      const snack = CLAIMABLE_SNACKS.find((s) => s.id === snackId)
      if (!snack) return prev

      const required = prev.policy.pointsForSnackTiffin
      let earned = 0
      Object.entries(prev.mealAttendance).forEach(([date, meals]) => {
        const menu = getMenuForDate(date)
        ;['breakfast', 'lunch', 'dinner'].forEach((meal) => {
          if (meals[meal]?.status === 'skipped' && prev.policy.eligibleDietTypes.includes(menu[meal].dietType)) {
            earned += prev.policy.pointsPerSpecialSkip
          }
        })
      })

      const username = prev.session?.username || 'aarav.sharma'
      const spent = prev.claimedRewards
        .filter((c) => c.claimedBy === username || c.claimedBy === 'aarav.sharma')
        .reduce((s, c) => s + c.pointsSpent, 0)

      if (earned - spent < required) {
        showToast(`Need ${required} rebate points to claim a ${snack.type.toLowerCase()}.`, 'amber')
        return prev
      }

      const code = `TIF-${Math.floor(1000 + Math.random() * 9000)}`
      const claim = {
        id: `CLM-${Date.now()}`,
        snackId: snack.id,
        name: snack.name,
        type: snack.type,
        pointsSpent: required,
        code,
        claimedBy: username,
        date: getRelativeDate(0),
        status: 'Active Voucher',
      }

      showToast(`Claimed ${snack.name}! Voucher code: ${code}`)
      return {
        ...prev,
        claimedRewards: [claim, ...prev.claimedRewards],
        auditLogs: appendAudit(prev, `Claimed ${snack.name} (${required} pts) — Voucher ${code}`),
      }
    })
  }, [showToast])

  // =============================================
  // FEEDBACK, LOGS, POLLS, STUDENTS, MANAGEMENT
  // =============================================
  const triggerMealNotification = useCallback((meal = 'lunch') => {
    const today = getRelativeDate(0)
    const menu = getMenuForDate(today)
    const timeLabel = meal === 'breakfast' ? '9:35 AM' : meal === 'lunch' ? '2:35 PM' : '9:35 PM'
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      date: today,
      meal,
      menuItem: menu[meal].item,
      timestamp: `${timeLabel} · Just now`,
      status: 'pending',
    }
    setState((prev) => ({
      ...prev,
      feedbackNotifications: [newNotif, ...prev.feedbackNotifications],
    }))
    showToast(`Post-meal prompt: Rate today's ${MEAL_CONFIG[meal].label}!`, 'amber')
  }, [showToast])

  const submitFeedback = useCallback(({ notificationId, date, meal, rating, tags, comment }) => {
    setState((prev) => {
      const entry = {
        id: `FB-${Date.now()}`,
        studentName: prev.session?.username || 'student',
        date,
        meal,
        rating,
        tags,
        comment: comment.trim(),
      }
      return {
        ...prev,
        feedbackEntries: [entry, ...prev.feedbackEntries],
        feedbackNotifications: prev.feedbackNotifications.map((n) =>
          n.id === notificationId ? { ...n, status: 'submitted' } : n
        ),
        auditLogs: appendAudit(prev, `Submitted ${rating}/5 feedback for ${MEAL_CONFIG[meal].label}`),
      }
    })
    showToast('Thanks! Your meal feedback was sent to the mess committee.')
  }, [showToast])

  const dismissNotification = useCallback((notificationId) => {
    setState((prev) => ({
      ...prev,
      feedbackNotifications: prev.feedbackNotifications.filter((n) => n.id !== notificationId),
    }))
  }, [])

  const addDailyLog = useCallback(({ date, meal, cookedKg, wastedKg, note }) => {
    setState((prev) => {
      const log = {
        id: `LOG-${Date.now()}`,
        date,
        meal,
        cookedKg: Number(cookedKg),
        wastedKg: Number(wastedKg),
        costPerKg: MEAL_CONFIG[meal].costPerKg,
        note: note.trim(),
      }
      return {
        ...prev,
        dailyLogs: [log, ...prev.dailyLogs],
        auditLogs: appendAudit(
          prev,
          `Logged ${MEAL_CONFIG[meal].label}: ${cookedKg} kg cooked, ${wastedKg} kg wasted`
        ),
      }
    })
    showToast(`Saved ${MEAL_CONFIG[meal].label} log (${cookedKg} kg cooked, ${wastedKg} kg wasted).`)
  }, [showToast])

  const deleteDailyLog = useCallback((logId) => {
    setState((prev) => ({
      ...prev,
      dailyLogs: prev.dailyLogs.filter((l) => l.id !== logId),
      auditLogs: appendAudit(prev, `Deleted daily log ${logId}`),
    }))
    showToast('Daily log entry deleted.', 'info')
  }, [showToast])

  const toggleUpvote = useCallback((postId) => {
    setState((prev) => {
      const hasVoted = prev.upvotedIds.includes(postId)
      const upvotedIds = hasVoted
        ? prev.upvotedIds.filter((id) => id !== postId)
        : [...prev.upvotedIds, postId]
      const complaintsPolls = prev.complaintsPolls.map((item) =>
        item.id === postId ? { ...item, votes: item.votes + (hasVoted ? -1 : 1) } : item
      )
      return { ...prev, upvotedIds, complaintsPolls }
    })
  }, [])

  const votePollOption = useCallback((postId, optionId) => {
    setState((prev) => {
      const prevOption = prev.pollVotes[postId]
      if (prevOption === optionId) return prev
      const complaintsPolls = prev.complaintsPolls.map((item) => {
        if (item.id !== postId) return item
        return {
          ...item,
          votes: prevOption ? item.votes : item.votes + 1,
          options: item.options.map((opt) => {
            if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 }
            if (opt.id === prevOption) return { ...opt, votes: Math.max(0, opt.votes - 1) }
            return opt
          }),
        }
      })
      return {
        ...prev,
        pollVotes: { ...prev.pollVotes, [postId]: optionId },
        complaintsPolls,
      }
    })
    showToast('Vote recorded! Top concerns rise to the top.')
  }, [showToast])

  const createPost = useCallback(({ type, title, description, category, options, anonymous }) => {
    setState((prev) => {
      const newPost = {
        id: `CP-${Date.now()}`,
        type,
        title: title.trim(),
        description: description.trim(),
        category,
        author: anonymous ? 'anonymous' : prev.session?.username || 'student',
        createdAt: getRelativeDate(0),
        votes: 1,
        status: 'Open',
        authorityNote: '',
        options:
          type === 'poll'
            ? options
                .map((label) => label.trim())
                .filter(Boolean)
                .map((label, i) => ({ id: `opt-${Date.now()}-${i}`, label, votes: 0 }))
            : [],
      }
      return {
        ...prev,
        complaintsPolls: [newPost, ...prev.complaintsPolls],
        upvotedIds: [...prev.upvotedIds, newPost.id],
        auditLogs: appendAudit(prev, `Created ${type}: "${newPost.title}"`),
      }
    })
    showToast(type === 'poll' ? 'Poll published for students to vote!' : 'Complaint raised in the panel.')
  }, [showToast])

  const updatePostStatus = useCallback((postId, status, authorityNote) => {
    setState((prev) => ({
      ...prev,
      complaintsPolls: prev.complaintsPolls.map((item) =>
        item.id === postId ? { ...item, status, authorityNote } : item
      ),
      auditLogs: appendAudit(prev, `Changed post ${postId} status to "${status}"`),
    }))
    showToast(`Updated status to "${status}".`)
  }, [showToast])

  const addStudent = useCallback(({ name, rollNo, block, room, phone }) => {
    setState((prev) => {
      const student = {
        id: `STU-${Date.now()}`,
        name: name.trim(),
        rollNo: rollNo.trim().toUpperCase(),
        block: block.trim().toUpperCase(),
        room: room.trim().toUpperCase(),
        status: 'Active',
        baseSpecialSkipped: 0,
        baseVegSkipped: 0,
        phone: phone.trim() || '—',
      }
      return {
        ...prev,
        students: [student, ...prev.students],
        auditLogs: appendAudit(prev, `Added student record ${student.name} (${student.rollNo})`),
      }
    })
    showToast(`Added ${name} (${rollNo.toUpperCase()}) to hostel records.`)
  }, [showToast])

  const importDemoStudents = useCallback(() => {
    const sampleBatch = [
      { id: `STU-IMP-${Date.now()}-1`, name: 'Vikram Deshmukh', rollNo: '23CS112', block: 'A', room: 'A-305', status: 'Active', baseSpecialSkipped: 3, baseVegSkipped: 1, phone: '98201-11223' },
      { id: `STU-IMP-${Date.now()}-2`, name: 'Neha Chawla', rollNo: '22EC089', block: 'G', room: 'G-119', status: 'Active', baseSpecialSkipped: 6, baseVegSkipped: 2, phone: '98201-44556' },
      { id: `STU-IMP-${Date.now()}-3`, name: 'Arjun Patel', rollNo: '24ME021', block: 'B', room: 'B-401', status: 'Active', baseSpecialSkipped: 2, baseVegSkipped: 3, phone: '98201-77889' },
    ]
    setState((prev) => {
      const existingRolls = new Set(prev.students.map((s) => s.rollNo))
      const fresh = sampleBatch.filter((s) => !existingRolls.has(s.rollNo))
      if (fresh.length === 0) {
        showToast('Sample CSV records are already imported.', 'info')
        return prev
      }
      showToast(`Imported ${fresh.length} student records from authority CSV!`)
      return {
        ...prev,
        students: [...fresh, ...prev.students],
        auditLogs: appendAudit(prev, `Imported ${fresh.length} student records via CSV`),
      }
    })
  }, [showToast])

  const updatePolicy = useCallback((partial) => {
    setState((prev) => ({
      ...prev,
      policy: { ...prev.policy, ...partial },
      auditLogs: appendAudit(prev, `Updated rebate policy settings`),
    }))
    showToast('Rebate policy updated across the platform.')
  }, [showToast])

  const addAccount = useCallback(({ username, role, department }) => {
    setState((prev) => {
      const acc = {
        id: `ACC-${Date.now()}`,
        username: username.trim(),
        role,
        department: department.trim() || role,
        status: 'Active',
        lastLogin: 'Never',
      }
      return {
        ...prev,
        accounts: [acc, ...prev.accounts],
        auditLogs: appendAudit(prev, `Provisioned ${role} account: ${acc.username}`),
      }
    })
    showToast(`Added ${role} account "${username}".`)
  }, [showToast])

  const toggleAccountStatus = useCallback((accId) => {
    setState((prev) => {
      const target = prev.accounts.find((a) => a.id === accId)
      if (!target) return prev
      const nextStatus = target.status === 'Active' ? 'Suspended' : 'Active'
      return {
        ...prev,
        accounts: prev.accounts.map((a) => (a.id === accId ? { ...a, status: nextStatus } : a)),
        auditLogs: appendAudit(prev, `Set account ${target.username} to ${nextStatus}`),
      }
    })
  }, [])

  const removeAccount = useCallback((accId) => {
    setState((prev) => {
      const target = prev.accounts.find((a) => a.id === accId)
      return {
        ...prev,
        accounts: prev.accounts.filter((a) => a.id !== accId),
        auditLogs: target ? appendAudit(prev, `Removed account ${target.username}`) : prev.auditLogs,
      }
    })
    showToast('Account removed.', 'info')
  }, [showToast])

  const resetDemoData = useCallback(() => {
    const keepSession = state.session
    const keepTheme = state.theme
    localStorage.removeItem(STORAGE_KEY)
    setState({
      ...getInitialState(),
      session: keepSession,
      theme: keepTheme,
      activePage: keepSession ? defaultPageForRole(keepSession.role) : 'overview',
    })
    showToast('Demo data reset to default state.', 'info')
  }, [showToast, state.session, state.theme])

  // Historical Face-Scan stats for Authority (reflects today's live demo scan!)
  const getFaceScanStatsForDate = useCallback(
    (dateStr) => {
      const base = BASE_FACE_SCAN_STATS[dateStr] || {
        breakfast: { scanned: 204, skipped: 36 },
        lunch: { scanned: 215, skipped: 25 },
        dinner: { scanned: 205, skipped: 35 },
      }
      const total = TOTAL_REGISTERED_STUDENTS + Math.max(0, state.students.length - INITIAL_STUDENTS.length)
      const studentDay = state.mealAttendance[dateStr] || {}

      const adjust = (meal) => {
        const isScanned = studentDay[meal]?.status === 'scanned'
        const isSkipped = studentDay[meal]?.status === 'skipped'
        const baseSkip = base[meal].skipped
        const skip = dateStr === getRelativeDate(0)
          ? Math.max(0, baseSkip + (isSkipped ? 1 : isScanned ? -1 : 0))
          : baseSkip
        return {
          skip,
          eat: Math.max(0, total - skip),
        }
      }

      return {
        date: dateStr,
        total,
        breakfast: adjust('breakfast'),
        lunch: adjust('lunch'),
        dinner: adjust('dinner'),
      }
    },
    [state.mealAttendance, state.students.length]
  )

  const pendingNotificationsCount = state.feedbackNotifications.filter((n) => n.status === 'pending').length

  return (
    <MessContext.Provider
      value={{
        ...state,
        role: state.session?.role || 'student',
        toast,
        pendingNotificationsCount,
        login,
        logout,
        switchRoleQuick,
        setActivePage,
        setTheme,
        toggleTheme,
        toggleMagnetic,
        toggleFeedbackPrompts,
        simulateFaceScan,
        getRebatePointsSummary,
        claimSnackReward,
        triggerMealNotification,
        submitFeedback,
        dismissNotification,
        addDailyLog,
        deleteDailyLog,
        toggleUpvote,
        votePollOption,
        createPost,
        updatePostStatus,
        addStudent,
        importDemoStudents,
        updatePolicy,
        addAccount,
        toggleAccountStatus,
        removeAccount,
        resetDemoData,
        getFaceScanStatsForDate,
        showToast,
      }}
    >
      {children}
    </MessContext.Provider>
  )
}

export function useMess() {
  const ctx = useContext(MessContext)
  if (!ctx) throw new Error('useMess must be used inside MessProvider')
  return ctx
}
