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

export function formatDayLabel(dateStr) {
  const today = getRelativeDate(0)
  const yesterday = getRelativeDate(-1)
  if (dateStr === today) return 'Today'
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

export const TOTAL_STUDENTS = 240

export const DEFAULT_POLICY = {
  pointsPerSpecialSkip: 1,
  pointsForSnackTiffin: 4,
  eligibleDietTypes: ['paneer', 'nonveg'],
}

export const DIET_META = {
  veg: {
    label: 'Veg',
    fullLabel: 'Regular Veg',
    eligible: false,
    badge: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  },
  paneer: {
    label: 'Paneer',
    fullLabel: 'Paneer Special',
    eligible: true,
    badge: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
  },
  nonveg: {
    label: 'Non-Veg',
    fullLabel: 'Non-Veg Special',
    eligible: true,
    badge: 'bg-rose-500/15 text-rose-500 border-rose-500/30',
  },
}

export const MEAL_META = {
  breakfast: { label: 'Breakfast', time: '7:30 – 9:30 AM', costPerKg: 95, avgKg: 0.28, color: '#f59e0b' },
  lunch: { label: 'Lunch', time: '12:30 – 2:30 PM', costPerKg: 130, avgKg: 0.45, color: '#10b981' },
  dinner: { label: 'Dinner', time: '7:30 – 9:30 PM', costPerKg: 125, avgKg: 0.42, color: '#6366f1' },
}

export const WEEKLY_MENU = [
  {
    day: 'Sunday',
    breakfast: { dish: 'Masala Dosa & Chutney', diet: 'veg' },
    lunch: { dish: 'Paneer Butter Masala / Chicken Curry', diet: 'nonveg' },
    dinner: { dish: 'Aloo Paratha & Curd', diet: 'veg' },
  },
  {
    day: 'Monday',
    breakfast: { dish: 'Poha, Jalebi & Tea', diet: 'veg' },
    lunch: { dish: 'Rajma Chawal & Salad', diet: 'veg' },
    dinner: { dish: 'Kadhai Paneer & Roti', diet: 'paneer' },
  },
  {
    day: 'Tuesday',
    breakfast: { dish: 'Idli Vada & Sambar', diet: 'veg' },
    lunch: { dish: 'Chole Bhature & Lassi', diet: 'veg' },
    dinner: { dish: 'Kadhi Pakora & Rice', diet: 'veg' },
  },
  {
    day: 'Wednesday',
    breakfast: { dish: 'Aloo Puri & Pickle', diet: 'veg' },
    lunch: { dish: 'Dal Makhani & Rice', diet: 'veg' },
    dinner: { dish: 'Matar Paneer / Egg Curry', diet: 'paneer' },
  },
  {
    day: 'Thursday',
    breakfast: { dish: 'Upma & Boiled Egg', diet: 'nonveg' },
    lunch: { dish: 'Sambar Rice & Curd', diet: 'veg' },
    dinner: { dish: 'Veg & Chicken Biryani', diet: 'nonveg' },
  },
  {
    day: 'Friday',
    breakfast: { dish: 'Bread Omelette / Toast', diet: 'nonveg' },
    lunch: { dish: 'Yellow Dal & Aloo Gobhi', diet: 'veg' },
    dinner: { dish: 'Shahi Paneer & Butter Roti', diet: 'paneer' },
  },
  {
    day: 'Saturday',
    breakfast: { dish: 'Chole Kulche & Tea', diet: 'veg' },
    lunch: { dish: 'Khichdi, Kadhi & Papad', diet: 'veg' },
    dinner: { dish: 'Chicken Masala / Palak Paneer', diet: 'nonveg' },
  },
]

export function getMenuForDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const name = d.toLocaleDateString('en-US', { weekday: 'long' })
  return WEEKLY_MENU.find((m) => m.day === name) || WEEKLY_MENU[0]
}

export const SNACK_CATALOG = [
  { id: 'SNK-1', name: 'Samosa & Masala Chai', type: 'Snack', slot: '4:30 – 6:00 PM', desc: '2 samosas with chutney & hot tea' },
  { id: 'SNK-2', name: 'Idli-Vada Tiffin', type: 'Tiffin', slot: '7:30 – 9:30 AM', desc: '2 idlis, 1 vada & sambar' },
  { id: 'SNK-3', name: 'Masala Dosa Tiffin', type: 'Tiffin', slot: '5:00 – 6:30 PM', desc: 'Crisp dosa with coconut chutney' },
  { id: 'SNK-4', name: 'Bread Pakora & Tea', type: 'Snack', slot: '4:30 – 6:00 PM', desc: 'Stuffed pakora combo & masala chai' },
  { id: 'SNK-5', name: 'Vada Pav & Coffee', type: 'Snack', slot: '4:30 – 6:00 PM', desc: '2 vada pavs & filter coffee' },
  { id: 'SNK-6', name: 'Poha & Jalebi Tiffin', type: 'Tiffin', slot: '7:30 – 9:30 AM', desc: 'Warm poha with sev & 2 jalebis' },
]

export const PORTAL_PRESETS = {
  student: { username: 'aarav.sharma', passcode: 'student123', label: 'Student' },
  authority: { username: 'warden.mehta', passcode: 'warden123', label: 'Authority' },
  management: { username: 'webadmin.ops', passcode: 'manage123', label: 'Management' },
}

export const INITIAL_ACCOUNTS = [
  { id: 'ACC-1', username: 'aarav.sharma', role: 'student', detail: 'Block B · B-204', status: 'Active', lastLogin: 'Today, 09:12 AM' },
  { id: 'ACC-2', username: 'priya.nair', role: 'student', detail: 'Block G · G-112', status: 'Active', lastLogin: 'Yesterday' },
  { id: 'ACC-3', username: 'warden.mehta', role: 'authority', detail: 'Mess Committee', status: 'Active', lastLogin: 'Today, 08:45 AM' },
  { id: 'ACC-4', username: 'chef.rajesh', role: 'authority', detail: 'Kitchen Ops', status: 'Active', lastLogin: 'Today, 06:30 AM' },
  { id: 'ACC-5', username: 'webadmin.ops', role: 'management', detail: 'Web Manager', status: 'Active', lastLogin: 'Today, 10:05 AM' },
]

export const INITIAL_STUDENTS = [
  { id: 'STU-104', name: 'Aarav Sharma', rollNo: '22CS104', block: 'B', room: 'B-204', status: 'Active', specialSkips: 5, phone: '98765-43210' },
  { id: 'STU-108', name: 'Priya Nair', rollNo: '22EC042', block: 'G', room: 'G-112', status: 'Active', specialSkips: 8, phone: '98112-34567' },
  { id: 'STU-115', name: 'Rohan Kulkarni', rollNo: '23ME019', block: 'B', room: 'B-309', status: 'Leave', specialSkips: 10, phone: '98223-45678' },
  { id: 'STU-121', name: 'Ananya Verma', rollNo: '22CS088', block: 'G', room: 'G-205', status: 'Active', specialSkips: 3, phone: '98334-56789' },
  { id: 'STU-132', name: 'Kabir Mehta', rollNo: '21EE031', block: 'A', room: 'A-104', status: 'Active', specialSkips: 6, phone: '98445-67890' },
  { id: 'STU-140', name: 'Sneha Reddy', rollNo: '23CS054', block: 'G', room: 'G-318', status: 'Active', specialSkips: 4, phone: '98556-78901' },
  { id: 'STU-149', name: 'Devansh Joshi', rollNo: '22CE017', block: 'A', room: 'A-221', status: 'Active', specialSkips: 9, phone: '98667-89012' },
  { id: 'STU-156', name: 'Meera Iyer', rollNo: '21CS092', block: 'G', room: 'G-402', status: 'Leave', specialSkips: 12, phone: '98778-90123' },
]

export const BASE_SCAN_STATS = {
  [getRelativeDate(-6)]: { breakfast: 36, lunch: 22, dinner: 32 },
  [getRelativeDate(-5)]: { breakfast: 42, lunch: 26, dinner: 35 },
  [getRelativeDate(-4)]: { breakfast: 51, lunch: 38, dinner: 46 },
  [getRelativeDate(-3)]: { breakfast: 47, lunch: 31, dinner: 39 },
  [getRelativeDate(-2)]: { breakfast: 29, lunch: 18, dinner: 25 },
  [getRelativeDate(-1)]: { breakfast: 38, lunch: 23, dinner: 31 },
  [getRelativeDate(0)]: { breakfast: 44, lunch: 28, dinner: 41 },
}

// Seed 10 days of student face-scan attendance (5 missed paneer/nonveg => 5 pts ready to test)
function buildInitialAttendance() {
  const data = {}
  let specialSkipped = 0
  let vegSkipped = 0

  for (let offset = -9; offset <= 0; offset++) {
    const date = getRelativeDate(offset)
    const menu = getMenuForDate(date)
    data[date] = {}

    ;['breakfast', 'lunch', 'dinner'].forEach((meal) => {
      if (offset === 0 && meal === 'dinner') {
        data[date][meal] = { status: 'pending', scanTime: null }
        return
      }
      const diet = menu[meal].diet
      if ((diet === 'paneer' || diet === 'nonveg') && specialSkipped < 5) {
        data[date][meal] = { status: 'skipped', scanTime: null }
        specialSkipped += 1
      } else if (diet === 'veg' && vegSkipped < 2 && offset >= -4 && offset < 0) {
        data[date][meal] = { status: 'skipped', scanTime: null }
        vegSkipped += 1
      } else {
        const time = meal === 'breakfast' ? '8:14 AM' : meal === 'lunch' ? '1:18 PM' : '8:06 PM'
        data[date][meal] = { status: 'scanned', scanTime: time }
      }
    })
  }
  return data
}

export const INITIAL_ATTENDANCE = buildInitialAttendance()

export const INITIAL_VOUCHERS = [
  {
    id: 'CLM-1',
    name: 'Samosa & Masala Chai',
    type: 'Snack',
    pointsSpent: 4,
    code: 'TIF-4821',
    claimedBy: 'priya.nair',
    date: getRelativeDate(-1),
    status: 'Redeemed',
  },
]

const LOG_SEED = [
  [-9, 'breakfast', 62, 7, 'Normal morning turnout'],
  [-9, 'lunch', 100, 12, ''],
  [-9, 'dinner', 96, 18, 'Overcooked dal batch'],
  [-8, 'breakfast', 60, 6, ''],
  [-8, 'lunch', 98, 10, ''],
  [-8, 'dinner', 94, 16, 'Fewer students on campus'],
  [-7, 'breakfast', 58, 5, ''],
  [-7, 'lunch', 95, 11, ''],
  [-7, 'dinner', 92, 15, ''],
  [-6, 'breakfast', 58, 6, ''],
  [-6, 'lunch', 96, 9, 'Special Sunday menu'],
  [-6, 'dinner', 90, 17, ''],
  [-5, 'breakfast', 60, 7, ''],
  [-5, 'lunch', 98, 10, ''],
  [-5, 'dinner', 94, 14, 'Reduced roti batch'],
  [-4, 'breakfast', 57, 5, ''],
  [-4, 'lunch', 96, 12, ''],
  [-4, 'dinner', 91, 13, ''],
  [-3, 'breakfast', 59, 6, ''],
  [-3, 'lunch', 97, 8, ''],
  [-3, 'dinner', 89, 12, 'Matched scan turnout'],
  [-2, 'breakfast', 58, 4, 'Low waste'],
  [-2, 'lunch', 95, 7, 'Good rice estimate'],
  [-2, 'dinner', 88, 10, 'Cut extra batch'],
  [-1, 'breakfast', 55, 5, ''],
  [-1, 'lunch', 94, 8, ''],
  [-1, 'dinner', 86, 9, 'Lowest waste this month'],
]

export const INITIAL_DAILY_LOGS = LOG_SEED.map(([offset, meal, cookedKg, wastedKg, note], idx) => ({
  id: `LOG-${idx + 1}`,
  date: getRelativeDate(offset),
  meal,
  cookedKg,
  wastedKg,
  costPerKg: MEAL_META[meal].costPerKg,
  note,
}))

export const FEEDBACK_TAGS = [
  'Great Taste',
  'Served Cold',
  'Too Salty',
  'Too Oily',
  'Less Quantity',
  'Hygiene',
  'Fresh & Hot',
]

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    date: getRelativeDate(0),
    meal: 'breakfast',
    dish: getMenuForDate(getRelativeDate(0)).breakfast.dish,
    time: '9:35 AM',
    status: 'pending',
  },
]

export const INITIAL_FEEDBACK = [
  { id: 'FB-1', author: 'aarav.sharma', date: getRelativeDate(-1), meal: 'lunch', rating: 4, tags: ['Fresh & Hot'], comment: 'Dal tasted good; slightly less oil in sabzi would help.' },
  { id: 'FB-2', author: 'priya.nair', date: getRelativeDate(-1), meal: 'dinner', rating: 2, tags: ['Served Cold'], comment: 'Rotis cooled down after 8:45 PM.' },
  { id: 'FB-3', author: 'kabir.mehta', date: getRelativeDate(-2), meal: 'breakfast', rating: 5, tags: ['Great Taste'], comment: 'Fresh chutney and good sambar consistency.' },
]

export const INITIAL_POSTS = [
  {
    id: 'CP-1',
    type: 'poll',
    title: 'Install a 55" TV in the Dining Hall',
    description: 'Makes evening dinners more lively during matches and campus events.',
    category: 'Facility Upgrade',
    author: 'rohan.kulkarni',
    createdAt: getRelativeDate(-4),
    votes: 142,
    status: 'Under Review',
    reply: 'Budget quote received. Reviewing with warden this week.',
    options: [
      { id: 'o1', label: 'Yes — main wall', votes: 118 },
      { id: 'o2', label: 'Yes — low volume', votes: 54 },
      { id: 'o3', label: 'No — keep quiet', votes: 21 },
    ],
  },
  {
    id: 'CP-2',
    type: 'complaint',
    title: 'Block B water cooler dispenses warm water',
    description: 'Turns lukewarm during peak lunch hour (1–2 PM).',
    category: 'Hygiene',
    author: 'priya.nair',
    createdAt: getRelativeDate(-3),
    votes: 96,
    status: 'Planned',
    reply: 'Servicing scheduled for tomorrow afternoon.',
    options: [],
  },
  {
    id: 'CP-3',
    type: 'poll',
    title: 'Extra dustbin near handwash exit',
    description: 'Single bin overflows by 8:30 PM every night.',
    category: 'Facility Upgrade',
    author: 'ananya.verma',
    createdAt: getRelativeDate(-2),
    votes: 84,
    status: 'Planned',
    reply: 'Approved — two covered bins arriving Saturday.',
    options: [
      { id: 'o4', label: 'Add 2 covered bins', votes: 89 },
      { id: 'o5', label: '1 large bin is enough', votes: 14 },
    ],
  },
  {
    id: 'CP-4',
    type: 'complaint',
    title: 'Cold rotis after 8:45 PM',
    description: 'Students returning from labs get cold rotis. Smaller fresh batches would fix it.',
    category: 'Food Quality',
    author: 'kabir.mehta',
    createdAt: getRelativeDate(-1),
    votes: 78,
    status: 'Open',
    reply: '',
    options: [],
  },
]

export const INITIAL_AUDIT = [
  { id: 'AUD-1', time: '09:42 AM', actor: 'webadmin.ops', role: 'management', action: 'Verified rebate policy (4 pts = 1 Snack/Tiffin)' },
  { id: 'AUD-2', time: '09:12 AM', actor: 'warden.mehta', role: 'authority', action: 'Marked water cooler complaint as Planned' },
  { id: 'AUD-3', time: '08:50 AM', actor: 'chef.rajesh', role: 'authority', action: 'Logged dinner waste (86 kg cooked, 9 kg wasted)' },
  { id: 'AUD-4', time: '08:15 AM', actor: 'priya.nair', role: 'student', action: 'Redeemed voucher TIF-4821 (Samosa & Chai)' },
]
