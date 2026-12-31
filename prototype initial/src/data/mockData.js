// Helper to generate YYYY-MM-DD strings relative to today
export function getRelativeDate(offsetDays = 0) {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().split('T')[0]
}

export function formatShortDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export function formatDayName(dateStr) {
  const today = getRelativeDate(0)
  const tomorrow = getRelativeDate(1)
  const yesterday = getRelativeDate(-1)
  if (dateStr === today) return 'Today'
  if (dateStr === tomorrow) return 'Tomorrow'
  if (dateStr === yesterday) return 'Yesterday'
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-IN', { weekday: 'short' })
}

export function formatTimeNow() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const TOTAL_REGISTERED_STUDENTS = 240

// ============================================================
// REBATE POLICY: POINTS ONLY (NO MONEY!)
// • No pre-skipping required — meals are tracked via Face Scan at the counter.
// • Missing a Face Scan auto-records the meal as Skipped.
// • Rebate points earned ONLY when skipping Paneer / Non-Veg meals.
// • 4 Rebate Points = 1 Snack or Tiffin (and nothing more).
// ============================================================
export const DEFAULT_POLICY = {
  pointsPerSpecialSkip: 1,
  pointsForSnackTiffin: 4,
  eligibleDietTypes: ['paneer', 'nonveg'],
  cashRefundAllowed: false,
  fullMealClaimAllowed: false,
}

export const DIET_BADGES = {
  veg: {
    label: 'Regular Veg',
    short: 'Veg',
    eligible: false,
    className: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
  },
  paneer: {
    label: 'Paneer Special',
    short: 'Paneer',
    eligible: true,
    className: 'bg-amber-500/15 text-amber-600 border-amber-500/35',
  },
  nonveg: {
    label: 'Non-Veg Special',
    short: 'Non-Veg',
    eligible: true,
    className: 'bg-rose-500/15 text-rose-500 border-rose-500/35',
  },
}

export const MEAL_CONFIG = {
  breakfast: {
    label: 'Breakfast',
    time: '7:30 – 9:30 AM',
    costPerKg: 95,
    avgKgPerStudent: 0.28,
    color: '#d97706',
    bgClass: 'bg-amber-500/15 text-amber-600 border-amber-500/30',
  },
  lunch: {
    label: 'Lunch',
    time: '12:30 – 2:30 PM',
    costPerKg: 130,
    avgKgPerStudent: 0.45,
    color: '#10b981',
    bgClass: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
  },
  dinner: {
    label: 'Dinner',
    time: '7:30 – 9:30 PM',
    costPerKg: 125,
    avgKgPerStudent: 0.42,
    color: '#6366f1',
    bgClass: 'bg-indigo-500/15 text-indigo-500 border-indigo-500/30',
  },
}

export const WEEKLY_MENU = [
  {
    day: 'Sunday',
    breakfast: { item: 'Masala Dosa, Sambar & Coconut Chutney', dietType: 'veg' },
    lunch: { item: 'Paneer Butter Masala / Chicken Curry, Pulao & Raita', dietType: 'nonveg' },
    dinner: { item: 'Aloo Paratha, Curd & Gulab Jamun', dietType: 'veg' },
  },
  {
    day: 'Monday',
    breakfast: { item: 'Poha, Jalebi & Masala Chai', dietType: 'veg' },
    lunch: { item: 'Rajma Chawal, Jeera Aloo & Salad', dietType: 'veg' },
    dinner: { item: 'Kadhai Paneer, Dal Tadka, Roti & Rice', dietType: 'paneer' },
  },
  {
    day: 'Tuesday',
    breakfast: { item: 'Idli Vada, Sambar & Tea', dietType: 'veg' },
    lunch: { item: 'Chole Bhature, Onion Salad & Lassi', dietType: 'veg' },
    dinner: { item: 'Kadhi Pakora, Bhindi Fry & Phulka', dietType: 'veg' },
  },
  {
    day: 'Wednesday',
    breakfast: { item: 'Aloo Puri & Pickle', dietType: 'veg' },
    lunch: { item: 'Dal Makhani, Steamed Rice & Papad', dietType: 'veg' },
    dinner: { item: 'Matar Paneer / Egg Curry, Roti & Kheer', dietType: 'paneer' },
  },
  {
    day: 'Thursday',
    breakfast: { item: 'Upma, Boiled Egg / Banana & Coffee', dietType: 'nonveg' },
    lunch: { item: 'Sambar Rice, Cabbage Poriyal & Curd', dietType: 'veg' },
    dinner: { item: 'Veg & Chicken Dum Biryani, Salan & Raita', dietType: 'nonveg' },
  },
  {
    day: 'Friday',
    breakfast: { item: 'Bread Omelette / Toast Jam & Milk', dietType: 'nonveg' },
    lunch: { item: 'Yellow Dal, Aloo Gobhi, Rice & Roti', dietType: 'veg' },
    dinner: { item: 'Shahi Paneer, Jeera Rice & Butter Roti', dietType: 'paneer' },
  },
  {
    day: 'Saturday',
    breakfast: { item: 'Chole Kulche & Sweet Tea', dietType: 'veg' },
    lunch: { item: 'Khichdi, Kadhi, Aloo Chokha & Papad', dietType: 'veg' },
    dinner: { item: 'Chicken Masala / Palak Paneer & Naan', dietType: 'nonveg' },
  },
]

export function getMenuForDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const dayName = d.toLocaleDateString('en-US', { weekday: 'long' })
  return WEEKLY_MENU.find((m) => m.day === dayName) || WEEKLY_MENU[0]
}

// Strict claimable items: ONLY Snacks / Tiffins at 4 points each (nothing more!)
export const CLAIMABLE_SNACKS = [
  {
    id: 'SNK-1',
    name: 'Evening Samosa & Masala Chai',
    slot: 'Evening Snack · 4:30 – 6:00 PM',
    pointsCost: 4,
    type: 'Snack',
    note: '2 hot samosas with chutney & ginger tea',
  },
  {
    id: 'SNK-2',
    name: 'Idli-Vada & Sambar Tiffin',
    slot: 'Morning Tiffin · 7:30 – 9:30 AM',
    pointsCost: 4,
    type: 'Tiffin',
    note: '2 idlis, 1 medu vada & coconut chutney',
  },
  {
    id: 'SNK-3',
    name: 'Masala Dosa Tiffin',
    slot: 'Evening Tiffin · 5:00 – 6:30 PM',
    pointsCost: 4,
    type: 'Tiffin',
    note: 'Crisp masala dosa with sambar',
  },
  {
    id: 'SNK-4',
    name: 'Bread Pakora & Tea Combo',
    slot: 'Evening Snack · 4:30 – 6:00 PM',
    pointsCost: 4,
    type: 'Snack',
    note: 'Stuffed paneer/aloo pakora & masala chai',
  },
  {
    id: 'SNK-5',
    name: 'Vada Pav & Filter Coffee',
    slot: 'Evening Snack · 4:30 – 6:00 PM',
    pointsCost: 4,
    type: 'Snack',
    note: '2 Mumbai vada pavs & hot filter coffee',
  },
  {
    id: 'SNK-6',
    name: 'Poha & Jalebi Tiffin',
    slot: 'Morning Tiffin · 7:30 – 9:30 AM',
    pointsCost: 4,
    type: 'Tiffin',
    note: 'Classic Indori poha with sev & 2 jalebis',
  },
]

export const NON_CLAIMABLE_ITEMS = [
  { name: 'Full Lunch / Dinner Meal', reason: 'Not eligible under tiffin-only policy' },
  { name: 'Cash Refund / UPI Payout', reason: 'Rebates are strictly points — never money' },
  { name: 'Monthly Mess Fee Deduction', reason: 'Points cap at 1 snack or tiffin per 4 pts' },
]

export const DEMO_CREDENTIALS = [
  { role: 'student', username: 'aarav.sharma', code: 'student123', label: 'Student' },
  { role: 'authority', username: 'warden.mehta', code: 'warden123', label: 'Authority' },
  { role: 'management', username: 'webadmin.ops', code: 'manage123', label: 'Management' },
]

export const INITIAL_ACCOUNTS = [
  { id: 'ACC-1', username: 'aarav.sharma', role: 'student', department: 'Hostel B · B-204', status: 'Active', lastLogin: 'Today, 09:12 AM' },
  { id: 'ACC-2', username: 'priya.nair', role: 'student', department: 'Hostel G · G-112', status: 'Active', lastLogin: 'Yesterday' },
  { id: 'ACC-3', username: 'warden.mehta', role: 'authority', department: 'Mess Committee', status: 'Active', lastLogin: 'Today, 08:45 AM' },
  { id: 'ACC-4', username: 'chef.rajesh', role: 'authority', department: 'Kitchen Operations', status: 'Active', lastLogin: 'Today, 06:30 AM' },
  { id: 'ACC-5', username: 'webadmin.ops', role: 'management', department: 'Web Managers', status: 'Active', lastLogin: 'Today, 10:05 AM' },
]

export const INITIAL_STUDENTS = [
  { id: 'STU-104', name: 'Aarav Sharma', rollNo: '22CS104', block: 'B', room: 'B-204', status: 'Active', baseSpecialSkipped: 5, baseVegSkipped: 3, phone: '98765-43210' },
  { id: 'STU-108', name: 'Priya Nair', rollNo: '22EC042', block: 'G', room: 'G-112', status: 'Active', baseSpecialSkipped: 8, baseVegSkipped: 4, phone: '98112-34567' },
  { id: 'STU-115', name: 'Rohan Kulkarni', rollNo: '23ME019', block: 'B', room: 'B-309', status: 'Home Leave', baseSpecialSkipped: 10, baseVegSkipped: 9, phone: '98223-45678' },
  { id: 'STU-121', name: 'Ananya Verma', rollNo: '22CS088', block: 'G', room: 'G-205', status: 'Active', baseSpecialSkipped: 3, baseVegSkipped: 2, phone: '98334-56789' },
  { id: 'STU-132', name: 'Kabir Mehta', rollNo: '21EE031', block: 'A', room: 'A-104', status: 'Active', baseSpecialSkipped: 6, baseVegSkipped: 5, phone: '98445-67890' },
  { id: 'STU-140', name: 'Sneha Reddy', rollNo: '23CS054', block: 'G', room: 'G-318', status: 'Active', baseSpecialSkipped: 4, baseVegSkipped: 1, phone: '98556-78901' },
  { id: 'STU-149', name: 'Devansh Joshi', rollNo: '22CE017', block: 'A', room: 'A-221', status: 'Active', baseSpecialSkipped: 9, baseVegSkipped: 6, phone: '98667-89012' },
  { id: 'STU-156', name: 'Meera Iyer', rollNo: '21CS092', block: 'G', room: 'G-402', status: 'Home Leave', baseSpecialSkipped: 12, baseVegSkipped: 8, phone: '98778-90123' },
  { id: 'STU-162', name: 'Siddharth Rao', rollNo: '23EC067', block: 'B', room: 'B-115', status: 'Active', baseSpecialSkipped: 2, baseVegSkipped: 4, phone: '98889-01234' },
  { id: 'STU-174', name: 'Ishita Banerjee', rollNo: '22ME044', block: 'G', room: 'G-210', status: 'Active', baseSpecialSkipped: 7, baseVegSkipped: 3, phone: '98990-12345' },
]

// Historical 7-day hostel face-scan attendance (past 6 days + today)
export const BASE_FACE_SCAN_STATS = {
  [getRelativeDate(-6)]: { breakfast: { scanned: 204, skipped: 36 }, lunch: { scanned: 218, skipped: 22 }, dinner: { scanned: 208, skipped: 32 } },
  [getRelativeDate(-5)]: { breakfast: { scanned: 198, skipped: 42 }, lunch: { scanned: 214, skipped: 26 }, dinner: { scanned: 205, skipped: 35 } },
  [getRelativeDate(-4)]: { breakfast: { scanned: 189, skipped: 51 }, lunch: { scanned: 202, skipped: 38 }, dinner: { scanned: 194, skipped: 46 } },
  [getRelativeDate(-3)]: { breakfast: { scanned: 193, skipped: 47 }, lunch: { scanned: 209, skipped: 31 }, dinner: { scanned: 201, skipped: 39 } },
  [getRelativeDate(-2)]: { breakfast: { scanned: 211, skipped: 29 }, lunch: { scanned: 222, skipped: 18 }, dinner: { scanned: 215, skipped: 25 } },
  [getRelativeDate(-1)]: { breakfast: { scanned: 202, skipped: 38 }, lunch: { scanned: 217, skipped: 23 }, dinner: { scanned: 209, skipped: 31 } },
  [getRelativeDate(0)]: { breakfast: { scanned: 196, skipped: 44 }, lunch: { scanned: 212, skipped: 28 }, dinner: { scanned: 199, skipped: 41 } },
}

// Build 10-day Face-Scan Attendance log for the logged-in student
// status: 'scanned' (ate at counter) | 'skipped' (no face scan -> auto-logged skipped)
function buildInitialAttendance() {
  const map = {}
  let specialSkipped = 0
  let vegSkipped = 0

  for (let offset = -9; offset <= 0; offset++) {
    const date = getRelativeDate(offset)
    const menu = getMenuForDate(date)
    map[date] = {}

    ;['breakfast', 'lunch', 'dinner'].forEach((meal) => {
      if (offset === 0 && meal === 'dinner') {
        // Today's dinner hasn't closed yet; default to no scan yet (pending/skipped until scanned)
        map[date][meal] = { status: 'pending', scanTime: null }
        return
      }
      const diet = menu[meal].dietType
      if ((diet === 'paneer' || diet === 'nonveg') && specialSkipped < 5) {
        map[date][meal] = { status: 'skipped', scanTime: null }
        specialSkipped += 1
      } else if (diet === 'veg' && vegSkipped < 3 && offset >= -5 && offset < 0) {
        map[date][meal] = { status: 'skipped', scanTime: null }
        vegSkipped += 1
      } else {
        const defaultTime =
          meal === 'breakfast' ? '8:14 AM' : meal === 'lunch' ? '1:18 PM' : '8:06 PM'
        map[date][meal] = { status: 'scanned', scanTime: defaultTime }
      }
    })
  }
  return map
}

export const INITIAL_MEAL_ATTENDANCE = buildInitialAttendance()

export const INITIAL_CLAIMED_REWARDS = [
  {
    id: 'CLM-1001',
    snackId: 'SNK-1',
    name: 'Evening Samosa & Masala Chai',
    type: 'Snack',
    pointsSpent: 4,
    code: 'TIF-4821',
    claimedBy: 'priya.nair',
    date: getRelativeDate(-2),
    status: 'Redeemed',
  },
]

const WASTE_PATTERNS = [
  [-13, 'breakfast', 62, 7, 'Normal morning turnout'],
  [-13, 'lunch', 98, 11, ''],
  [-13, 'dinner', 94, 17, 'Rainy evening, fewer students came'],
  [-12, 'breakfast', 64, 9, ''],
  [-12, 'lunch', 102, 10, 'Popular Rajma menu'],
  [-12, 'dinner', 96, 19, 'Overcooked dal batch'],
  [-11, 'breakfast', 60, 6, ''],
  [-11, 'lunch', 99, 13, ''],
  [-11, 'dinner', 95, 16, 'Many 3rd-years at fest practice'],
  [-10, 'breakfast', 58, 5, 'Adjusted portion size'],
  [-10, 'lunch', 100, 12, ''],
  [-10, 'dinner', 92, 15, ''],
  [-9, 'breakfast', 63, 10, 'Late breakfast rush ended early'],
  [-9, 'lunch', 104, 8, 'Paneer / Non-veg day — low waste'],
  [-9, 'dinner', 96, 18, 'High rice leftover'],
  [-8, 'breakfast', 61, 8, ''],
  [-8, 'lunch', 95, 14, 'Friday afternoon exodus'],
  [-8, 'dinner', 93, 21, 'Weekend home-leave dip uncounted'],
  [-7, 'breakfast', 56, 7, ''],
  [-7, 'lunch', 92, 11, ''],
  [-7, 'dinner', 88, 16, ''],
  [-6, 'breakfast', 58, 6, ''],
  [-6, 'lunch', 96, 9, 'Special Sunday menu'],
  [-6, 'dinner', 90, 17, ''],
  [-5, 'breakfast', 60, 7, ''],
  [-5, 'lunch', 98, 10, ''],
  [-5, 'dinner', 94, 15, 'Reduced roti batch by 4 kg'],
  [-4, 'breakfast', 57, 5, ''],
  [-4, 'lunch', 96, 12, ''],
  [-4, 'dinner', 92, 14, ''],
  [-3, 'breakfast', 59, 6, ''],
  [-3, 'lunch', 97, 8, ''],
  [-3, 'dinner', 89, 12, 'Used face-scan attendance trend'],
  [-2, 'breakfast', 58, 4, 'Matched face-scan turnout!'],
  [-2, 'lunch', 95, 7, 'Big drop in leftover rice'],
  [-2, 'dinner', 88, 11, 'Cut extra rice by 6 kg'],
  [-1, 'breakfast', 55, 5, ''],
  [-1, 'lunch', 94, 8, ''],
  [-1, 'dinner', 86, 10, 'Lowest waste recorded this month'],
]

export const INITIAL_DAILY_LOGS = WASTE_PATTERNS.map(([offset, meal, cookedKg, wastedKg, note], idx) => ({
  id: `LOG-${idx + 1}`,
  date: getRelativeDate(offset),
  meal,
  cookedKg,
  wastedKg,
  costPerKg: MEAL_CONFIG[meal].costPerKg,
  note,
}))

export const FEEDBACK_TAGS = [
  'Great Taste',
  'Served Cold',
  'Too Salty',
  'Too Oily',
  'Less Quantity',
  'Hygiene Issue',
  'Fresh & Hot',
  'Needs More Spice',
]

export const INITIAL_FEEDBACK_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    date: getRelativeDate(0),
    meal: 'breakfast',
    menuItem: getMenuForDate(getRelativeDate(0)).breakfast.item,
    timestamp: '9:35 AM · Today',
    status: 'pending',
  },
]

export const INITIAL_FEEDBACK_ENTRIES = [
  {
    id: 'FB-1',
    studentName: 'aarav.sharma',
    date: getRelativeDate(-1),
    meal: 'lunch',
    rating: 4,
    tags: ['Great Taste', 'Fresh & Hot'],
    comment: 'Dal was really good today. Slightly less oil in the sabzi would make it perfect.',
  },
  {
    id: 'FB-2',
    studentName: 'priya.nair',
    date: getRelativeDate(-1),
    meal: 'dinner',
    rating: 2,
    tags: ['Served Cold', 'Less Quantity'],
    comment: 'Rotis reached the counter cold after 8:45 PM. Please keep a warmer tray.',
  },
  {
    id: 'FB-3',
    studentName: 'kabir.mehta',
    date: getRelativeDate(-2),
    meal: 'breakfast',
    rating: 5,
    tags: ['Great Taste', 'Fresh & Hot'],
    comment: 'Best breakfast this week! Chutney was fresh and sambar had proper consistency.',
  },
  {
    id: 'FB-4',
    studentName: 'ananya.verma',
    date: getRelativeDate(-2),
    meal: 'dinner',
    rating: 3,
    tags: ['Too Salty'],
    comment: 'Paneer gravy had extra salt. Please taste-test before putting out the batch.',
  },
]

export const INITIAL_COMPLAINTS_POLLS = [
  {
    id: 'CP-1',
    type: 'poll',
    title: 'Install a 55" TV in the Dining Hall',
    description: 'Would make evening dinners and live cricket matches more lively and bring students together in the mess instead of ordering out.',
    category: 'Facility Upgrade',
    author: 'rohan.kulkarni',
    createdAt: getRelativeDate(-5),
    votes: 142,
    status: 'Under Review',
    authorityNote: 'Budget quote received from campus estate office. Reviewing with hostel warden this Friday.',
    options: [
      { id: 'opt-1a', label: 'Yes — near the main wall', votes: 118 },
      { id: 'opt-1b', label: 'Yes — low volume / subtitles only', votes: 54 },
      { id: 'opt-1c', label: 'No — prefer a quiet dining hall', votes: 21 },
    ],
  },
  {
    id: 'CP-2',
    type: 'complaint',
    title: 'Water cooler near Block B exit dispenses warm water',
    description: 'During peak lunch hours (1–2 PM), the drinking water turns lukewarm and students are queueing up at the single working tap.',
    category: 'Hygiene & Maintenance',
    author: 'priya.nair',
    createdAt: getRelativeDate(-3),
    votes: 96,
    status: 'Planned',
    authorityNote: 'Compressor servicing scheduled for tomorrow at 3:00 PM after lunch.',
    options: [],
  },
  {
    id: 'CP-3',
    type: 'poll',
    title: 'Place an extra covered dustbin near the handwash exit',
    description: 'The single bin near the tray drop overflows by 8:30 PM every night. Adding a second larger bin will stop littering.',
    category: 'Facility Upgrade',
    author: 'ananya.verma',
    createdAt: getRelativeDate(-2),
    votes: 84,
    status: 'Planned',
    authorityNote: 'Approved! Two 80L pedal bins ordered and arriving Saturday.',
    options: [
      { id: 'opt-3a', label: 'Yes, add 2 covered bins', votes: 89 },
      { id: 'opt-3b', label: '1 large bin is enough', votes: 14 },
    ],
  },
  {
    id: 'CP-4',
    type: 'complaint',
    title: 'Rotis served after 8:45 PM are cold and chewy',
    description: 'Students coming back late from lab sessions consistently get leftover cold rotis. Please make smaller fresh batches.',
    category: 'Food Quality',
    author: 'kabir.mehta',
    createdAt: getRelativeDate(-4),
    votes: 78,
    status: 'Open',
    authorityNote: '',
    options: [],
  },
  {
    id: 'CP-5',
    type: 'poll',
    title: 'Add Masala Dosa Tiffin to evening points-claim menu?',
    description: 'Would be great to have a crispy South Indian tiffin option for 4 rebate points alongside samosa & chai.',
    category: 'Menu Change',
    author: 'aarav.sharma',
    createdAt: getRelativeDate(-1),
    votes: 63,
    status: 'Open',
    authorityNote: '',
    options: [
      { id: 'opt-5a', label: 'Yes — add to evening slot', votes: 61 },
      { id: 'opt-5b', label: 'Keep morning slot only', votes: 29 },
      { id: 'opt-5c', label: 'Rotate every alternate day', votes: 37 },
    ],
  },
]

export const INITIAL_AUDIT_LOGS = [
  { id: 'AUD-1', time: '09:42 AM', actor: 'webadmin.ops', role: 'management', action: 'Verified Face-Scan policy: 4 pts = 1 Snack/Tiffin (Paneer/Non-Veg skips only)' },
  { id: 'AUD-2', time: '09:12 AM', actor: 'warden.mehta', role: 'authority', action: 'Updated water cooler complaint status to "Planned"' },
  { id: 'AUD-3', time: '08:50 AM', actor: 'chef.rajesh', role: 'authority', action: 'Submitted yesterday’s dinner log (86 kg cooked, 10 kg wasted)' },
  { id: 'AUD-4', time: '08:15 AM', actor: 'priya.nair', role: 'student', action: 'Claimed Evening Samosa & Masala Chai tiffin voucher (TIF-4821, 4 pts)' },
]
