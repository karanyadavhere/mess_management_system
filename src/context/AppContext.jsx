import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import {
  BASE_SCAN_STATS,
  DEFAULT_POLICY,
  INITIAL_ACCOUNTS,
  INITIAL_ATTENDANCE,
  INITIAL_AUDIT,
  INITIAL_DAILY_LOGS,
  INITIAL_FEEDBACK,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_STUDENTS,
  INITIAL_VOUCHERS,
  MEAL_META,
  SNACK_CATALOG,
  TOTAL_STUDENTS,
  formatTimeNow,
  getMenuForDate,
  getRelativeDate,
} from '../data/storeData'

const STORAGE_KEY = 'mess_mgmt_system_v1'

export const AppContext = createContext(null)

function createInitialState() {
  return {
    session: null, // { username, role: 'student' | 'authority' | 'management' }
    activePage: 'overview',
    theme: 'dark',
    magneticEnabled: true,
    policy: DEFAULT_POLICY,
    accounts: INITIAL_ACCOUNTS,
    auditLogs: INITIAL_AUDIT,
    attendance: INITIAL_ATTENDANCE,
    vouchers: INITIAL_VOUCHERS,
    dailyLogs: INITIAL_DAILY_LOGS,
    notifications: INITIAL_NOTIFICATIONS,
    feedback: INITIAL_FEEDBACK,
    posts: INITIAL_POSTS,
    upvotedIds: ['CP-1'],
    pollVotes: {},
    students: INITIAL_STUDENTS,
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialState()
    const parsed = JSON.parse(raw)
    return {
      ...createInitialState(),
      ...parsed,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      policy: { ...DEFAULT_POLICY, ...(parsed.policy || {}) },
    }
  } catch {
    return createInitialState()
  }
}

function defaultPage(role) {
  if (role === 'authority') return 'turnout'
  if (role === 'management') return 'mgmt-overview'
  return 'overview'
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage errors
    }
  }, [state])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
  }, [state.theme])

  const notify = useCallback((message, tone = 'success') => {
    const id = Date.now() + Math.random()
    setToast({ id, message, tone })
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev))
    }, 3200)
  }, [])

  const pushAudit = (prev, action, actorOverride, roleOverride) => {
    const entry = {
      id: `AUD-${Date.now()}-${Math.floor(Math.random() * 100)}`,
      time: formatTimeNow(),
      actor: actorOverride || prev.session?.username || 'system',
      role: roleOverride || prev.session?.role || 'system',
      action,
    }
    return [entry, ...(prev.auditLogs || [])].slice(0, 60)
  }

  const login = useCallback((username, role) => {
    const clean = username.trim()
    if (!clean) return false

    setState((prev) => {
      const exists = prev.accounts.some(
        (a) => a.username.toLowerCase() === clean.toLowerCase() && a.role === role
      )
      const nextAccounts = exists
        ? prev.accounts.map((a) =>
            a.username.toLowerCase() === clean.toLowerCase() && a.role === role
              ? { ...a, lastLogin: `Today, ${formatTimeNow()}`, status: 'Active' }
              : a
          )
        : [
            {
              id: `ACC-${Date.now()}`,
              username: clean,
              role,
              detail: role === 'student' ? 'Hostel Resident' : role === 'authority' ? 'Mess Staff' : 'Web Manager',
              status: 'Active',
              lastLogin: `Today, ${formatTimeNow()}`,
            },
            ...prev.accounts,
          ]

      return {
        ...prev,
        session: { username: clean, role, loginAt: formatTimeNow() },
        activePage: defaultPage(role),
        accounts: nextAccounts,
        auditLogs: pushAudit(prev, `Signed in (${role})`, clean, role),
      }
    })
    if (typeof window !== 'undefined') window.location.hash = ''
    notify(`Signed in as ${clean}`)
    return true
  }, [notify])

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      auditLogs: prev.session ? pushAudit(prev, 'Signed out') : prev.auditLogs,
      session: null,
    }))
    if (typeof window !== 'undefined') window.location.hash = '#/'
    notify('Signed out', 'info')
  }, [notify])

  const setActivePage = useCallback((activePage) => {
    setState((prev) => ({ ...prev, activePage }))
  }, [])

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }))
  }, [])

  const toggleMagnetic = useCallback(() => {
    setState((prev) => {
      const next = !prev.magneticEnabled
      return {
        ...prev,
        magneticEnabled: next,
        auditLogs: pushAudit(prev, `Magnetic buttons ${next ? 'enabled' : 'disabled'}`),
      }
    })
  }, [])

  // Face-scan simulation (no pre-skipping)
  const toggleFaceScan = useCallback((date, meal) => {
    setState((prev) => {
      const day = prev.attendance[date] || {}
      const willScan = day[meal]?.status !== 'scanned'
      const nextDay = {
        ...day,
        [meal]: {
          status: willScan ? 'scanned' : 'skipped',
          scanTime: willScan ? formatTimeNow() : null,
        },
      }
      const diet = getMenuForDate(date)[meal].diet
      const eligible = prev.policy.eligibleDietTypes.includes(diet)

      if (willScan) {
        notify(`Face scan logged for ${MEAL_META[meal].label}`, 'info')
      } else {
        notify(
          eligible
            ? `No scan for ${MEAL_META[meal].label} — +${prev.policy.pointsPerSpecialSkip} pt`
            : `No scan for ${MEAL_META[meal].label} (0 pts)`,
          eligible ? 'success' : 'info'
        )
      }

      return {
        ...prev,
        attendance: { ...prev.attendance, [date]: nextDay },
        auditLogs: pushAudit(
          prev,
          `${willScan ? 'Face scan logged' : 'Missed scan (skipped)'}: ${MEAL_META[meal].label} (${date})`
        ),
      }
    })
  }, [notify])

  const getPointsSummary = useCallback(() => {
    const specialSkips = []
    let scannedCount = 0
    let vegSkipCount = 0
    let earned = 0

    Object.entries(state.attendance)
      .sort(([a], [b]) => b.localeCompare(a))
      .forEach(([date, meals]) => {
        const menu = getMenuForDate(date)
        ;['breakfast', 'lunch', 'dinner'].forEach((meal) => {
          const rec = meals[meal]
          if (!rec) return
          if (rec.status === 'scanned') {
            scannedCount += 1
            return
          }
          if (rec.status !== 'skipped') return

          const { diet, dish } = menu[meal]
          if (state.policy.eligibleDietTypes.includes(diet)) {
            const pts = state.policy.pointsPerSpecialSkip
            earned += pts
            specialSkips.push({ date, meal, diet, dish, points: pts })
          } else {
            vegSkipCount += 1
          }
        })
      })

    const myVouchers = state.vouchers.filter(
      (v) => !state.session || v.claimedBy === state.session.username || v.claimedBy === 'aarav.sharma'
    )
    const spent = myVouchers.reduce((s, v) => s + v.pointsSpent, 0)
    const available = Math.max(0, earned - spent)
    const cost = state.policy.pointsForSnackTiffin

    return {
      earned,
      spent,
      available,
      cost,
      claimableCount: Math.floor(available / cost),
      progress: available % cost,
      scannedCount,
      vegSkipCount,
      specialSkips,
      myVouchers,
    }
  }, [state.attendance, state.vouchers, state.policy, state.session])

  const claimSnack = useCallback((snackId) => {
    setState((prev) => {
      const snack = SNACK_CATALOG.find((s) => s.id === snackId)
      if (!snack) return prev
      const cost = prev.policy.pointsForSnackTiffin

      let earned = 0
      Object.entries(prev.attendance).forEach(([date, meals]) => {
        const menu = getMenuForDate(date)
        ;['breakfast', 'lunch', 'dinner'].forEach((meal) => {
          if (meals[meal]?.status === 'skipped' && prev.policy.eligibleDietTypes.includes(menu[meal].diet)) {
            earned += prev.policy.pointsPerSpecialSkip
          }
        })
      })

      const username = prev.session?.username || 'aarav.sharma'
      const spent = prev.vouchers
        .filter((v) => v.claimedBy === username || v.claimedBy === 'aarav.sharma')
        .reduce((s, v) => s + v.pointsSpent, 0)

      if (earned - spent < cost) {
        notify(`Need ${cost} points to claim`, 'amber')
        return prev
      }

      const code = `TIF-${Math.floor(1000 + Math.random() * 9000)}`
      const voucher = {
        id: `CLM-${Date.now()}`,
        name: snack.name,
        type: snack.type,
        pointsSpent: cost,
        code,
        claimedBy: username,
        date: getRelativeDate(0),
        status: 'Active',
      }
      notify(`Voucher ${code} issued`)
      return {
        ...prev,
        vouchers: [voucher, ...prev.vouchers],
        auditLogs: pushAudit(prev, `Claimed ${snack.name} (${code})`),
      }
    })
  }, [notify])

  const redeemVoucherCode = useCallback((codeInput) => {
    const code = codeInput.trim().toUpperCase()
    if (!code) return { ok: false, message: 'Enter a voucher code.' }

    let result = { ok: false, message: 'Voucher code not found.' }
    setState((prev) => {
      const match = prev.vouchers.find((v) => v.code.toUpperCase() === code)
      if (!match) return prev
      if (match.status === 'Redeemed') {
        result = { ok: false, message: 'Voucher already redeemed.' }
        return prev
      }
      result = { ok: true, message: `Redeemed: ${match.name} for @${match.claimedBy}` }
      notify(`Voucher ${code} redeemed`)
      return {
        ...prev,
        vouchers: prev.vouchers.map((v) => (v.id === match.id ? { ...v, status: 'Redeemed' } : v)),
        auditLogs: pushAudit(prev, `Redeemed voucher ${code} at counter`),
      }
    })
    return result
  }, [notify])

  const triggerFeedbackAlert = useCallback((meal = 'lunch') => {
    const today = getRelativeDate(0)
    const entry = {
      id: `NOTIF-${Date.now()}`,
      date: today,
      meal,
      dish: getMenuForDate(today)[meal].dish,
      time: formatTimeNow(),
      status: 'pending',
    }
    setState((prev) => ({ ...prev, notifications: [entry, ...prev.notifications] }))
    notify(`New feedback request for ${MEAL_META[meal].label}`, 'info')
  }, [notify])

  const submitFeedback = useCallback(({ notificationId, date, meal, rating, tags, comment }) => {
    setState((prev) => ({
      ...prev,
      feedback: [
        {
          id: `FB-${Date.now()}`,
          author: prev.session?.username || 'student',
          date,
          meal,
          rating,
          tags,
          comment: comment.trim(),
        },
        ...prev.feedback,
      ],
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, status: 'submitted' } : n
      ),
      auditLogs: pushAudit(prev, `Submitted ${rating}/5 review for ${MEAL_META[meal].label}`),
    }))
    notify('Feedback submitted')
  }, [notify])

  const dismissNotification = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }))
  }, [])

  const addDailyLog = useCallback(({ date, meal, cookedKg, wastedKg, note }) => {
    setState((prev) => ({
      ...prev,
      dailyLogs: [
        {
          id: `LOG-${Date.now()}`,
          date,
          meal,
          cookedKg: Number(cookedKg),
          wastedKg: Number(wastedKg),
          costPerKg: MEAL_META[meal].costPerKg,
          note: note.trim(),
        },
        ...prev.dailyLogs,
      ],
      auditLogs: pushAudit(prev, `Logged ${MEAL_META[meal].label}: ${cookedKg}kg cooked, ${wastedKg}kg wasted`),
    }))
    notify('Daily log saved')
  }, [notify])

  const deleteDailyLog = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      dailyLogs: prev.dailyLogs.filter((l) => l.id !== id),
    }))
    notify('Log deleted', 'info')
  }, [notify])

  const toggleUpvote = useCallback((id) => {
    setState((prev) => {
      const voted = prev.upvotedIds.includes(id)
      return {
        ...prev,
        upvotedIds: voted ? prev.upvotedIds.filter((x) => x !== id) : [...prev.upvotedIds, id],
        posts: prev.posts.map((p) => (p.id === id ? { ...p, votes: p.votes + (voted ? -1 : 1) } : p)),
      }
    })
  }, [])

  const votePoll = useCallback((postId, optionId) => {
    setState((prev) => {
      const prevOpt = prev.pollVotes[postId]
      if (prevOpt === optionId) return prev
      return {
        ...prev,
        pollVotes: { ...prev.pollVotes, [postId]: optionId },
        posts: prev.posts.map((p) => {
          if (p.id !== postId) return p
          return {
            ...p,
            votes: prevOpt ? p.votes : p.votes + 1,
            options: p.options.map((o) => {
              if (o.id === optionId) return { ...o, votes: o.votes + 1 }
              if (o.id === prevOpt) return { ...o, votes: Math.max(0, o.votes - 1) }
              return o
            }),
          }
        }),
      }
    })
    notify('Vote recorded')
  }, [notify])

  const createPost = useCallback(({ type, title, description, category, options, anonymous }) => {
    setState((prev) => {
      const post = {
        id: `CP-${Date.now()}`,
        type,
        title: title.trim(),
        description: description.trim(),
        category,
        author: anonymous ? 'anonymous' : prev.session?.username || 'student',
        createdAt: getRelativeDate(0),
        votes: 1,
        status: 'Open',
        reply: '',
        options:
          type === 'poll'
            ? options.map((l) => l.trim()).filter(Boolean).map((label, i) => ({ id: `opt-${Date.now()}-${i}`, label, votes: 0 }))
            : [],
      }
      return {
        ...prev,
        posts: [post, ...prev.posts],
        upvotedIds: [...prev.upvotedIds, post.id],
        auditLogs: pushAudit(prev, `Created ${type}: "${post.title}"`),
      }
    })
    notify(type === 'poll' ? 'Poll created' : 'Complaint submitted')
  }, [notify])

  const updatePost = useCallback((id, status, reply) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === id ? { ...p, status, reply } : p)),
      auditLogs: pushAudit(prev, `Updated post ${id} → ${status}`),
    }))
    notify(`Status set to ${status}`)
  }, [notify])

  const addStudent = useCallback(({ name, rollNo, block, room, phone }) => {
    setState((prev) => ({
      ...prev,
      students: [
        {
          id: `STU-${Date.now()}`,
          name: name.trim(),
          rollNo: rollNo.trim().toUpperCase(),
          block: block.trim().toUpperCase(),
          room: room.trim().toUpperCase(),
          status: 'Active',
          specialSkips: 0,
          phone: phone.trim() || '—',
        },
        ...prev.students,
      ],
      auditLogs: pushAudit(prev, `Added student ${rollNo.toUpperCase()}`),
    }))
    notify('Student added')
  }, [notify])

  const importDemoStudents = useCallback(() => {
    const batch = [
      { id: `STU-I1`, name: 'Vikram Deshmukh', rollNo: '23CS112', block: 'A', room: 'A-305', status: 'Active', specialSkips: 3, phone: '98201-11223' },
      { id: `STU-I2`, name: 'Neha Chawla', rollNo: '22EC089', block: 'G', room: 'G-119', status: 'Active', specialSkips: 6, phone: '98201-44556' },
    ]
    setState((prev) => {
      const rolls = new Set(prev.students.map((s) => s.rollNo))
      const fresh = batch.filter((s) => !rolls.has(s.rollNo))
      if (!fresh.length) {
        notify('Sample records already imported', 'info')
        return prev
      }
      notify(`Imported ${fresh.length} students`)
      return {
        ...prev,
        students: [...fresh, ...prev.students],
        auditLogs: pushAudit(prev, `Imported ${fresh.length} student records`),
      }
    })
  }, [notify])

  const updatePolicy = useCallback((partial) => {
    setState((prev) => ({
      ...prev,
      policy: { ...prev.policy, ...partial },
      auditLogs: pushAudit(prev, 'Updated rebate policy configuration'),
    }))
    notify('Policy updated')
  }, [notify])

  const addAccount = useCallback(({ username, role, detail }) => {
    setState((prev) => ({
      ...prev,
      accounts: [
        {
          id: `ACC-${Date.now()}`,
          username: username.trim(),
          role,
          detail: detail.trim() || role,
          status: 'Active',
          lastLogin: 'Never',
        },
        ...prev.accounts,
      ],
      auditLogs: pushAudit(prev, `Created ${role} account @${username.trim()}`),
    }))
    notify('Account created')
  }, [notify])

  const toggleAccountStatus = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.map((a) =>
        a.id === id ? { ...a, status: a.status === 'Active' ? 'Suspended' : 'Active' } : a
      ),
    }))
  }, [])

  const removeAccount = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.filter((a) => a.id !== id),
    }))
    notify('Account removed', 'info')
  }, [notify])

  const resetData = useCallback(() => {
    const keepSession = state.session
    const keepTheme = state.theme
    localStorage.removeItem(STORAGE_KEY)
    setState({
      ...createInitialState(),
      session: keepSession,
      theme: keepTheme,
      activePage: keepSession ? defaultPage(keepSession.role) : 'overview',
    })
    notify('Demo data reset', 'info')
  }, [notify, state.session, state.theme])

  const getScanStats = useCallback(
    (dateStr) => {
      const base = BASE_SCAN_STATS[dateStr] || { breakfast: 36, lunch: 25, dinner: 34 }
      const total = TOTAL_STUDENTS + Math.max(0, state.students.length - INITIAL_STUDENTS.length)
      const day = state.attendance[dateStr] || {}
      const calc = (meal) => {
        const delta =
          dateStr === getRelativeDate(0)
            ? day[meal]?.status === 'skipped'
              ? 1
              : day[meal]?.status === 'scanned'
              ? -1
              : 0
            : 0
        const skipped = Math.max(0, base[meal] + delta)
        return { skipped, scanned: Math.max(0, total - skipped) }
      }
      return {
        date: dateStr,
        total,
        breakfast: calc('breakfast'),
        lunch: calc('lunch'),
        dinner: calc('dinner'),
      }
    },
    [state.attendance, state.students.length]
  )

  const pendingCount = state.notifications.filter((n) => n.status === 'pending').length

  return (
    <AppContext.Provider
      value={{
        ...state,
        role: state.session?.role || null,
        toast,
        pendingCount,
        login,
        logout,
        setActivePage,
        toggleTheme,
        toggleMagnetic,
        toggleFaceScan,
        getPointsSummary,
        claimSnack,
        redeemVoucherCode,
        triggerFeedbackAlert,
        submitFeedback,
        dismissNotification,
        addDailyLog,
        deleteDailyLog,
        toggleUpvote,
        votePoll,
        createPost,
        updatePost,
        addStudent,
        importDemoStudents,
        updatePolicy,
        addAccount,
        toggleAccountStatus,
        removeAccount,
        resetData,
        getScanStats,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
