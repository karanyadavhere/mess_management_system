import { useState } from 'react'
import { Plus, Search, Upload, Users, X } from 'lucide-react'
import { useMess } from '../../context/MessContext'
import MagneticButton from '../../components/MagneticButton'

export default function StudentRecordsView() {
  const { students, addStudent, importDemoStudents, getRebatePointsSummary } = useMess()
  const [search, setSearch] = useState('')
  const [blockFilter, setBlockFilter] = useState('ALL')
  const [showAddModal, setShowAddModal] = useState(false)

  const [name, setName] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [block, setBlock] = useState('B')
  const [room, setRoom] = useState('')
  const [phone, setPhone] = useState('')

  const demoPts = getRebatePointsSummary()

  const filtered = students.filter((s) => {
    const matchesBlock = blockFilter === 'ALL' || s.block === blockFilter
    const q = search.toLowerCase()
    const matchesSearch =
      s.name.toLowerCase().includes(q) ||
      s.rollNo.toLowerCase().includes(q) ||
      s.room.toLowerCase().includes(q)
    return matchesBlock && matchesSearch
  })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim() || !rollNo.trim() || !room.trim()) return
    addStudent({ name, rollNo, block, room, phone })
    setName('')
    setRollNo('')
    setRoom('')
    setPhone('')
    setShowAddModal(false)
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-ink">Student Records</h2>
          <p className="text-sm text-ink-muted mt-1">
            Official hostel roster collected from authorities to verify skips, rebate points, and meal headcounts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <MagneticButton
            onClick={importDemoStudents}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl card-surface hover:border-accent-border text-ink-secondary text-sm font-semibold"
          >
            <Upload className="w-4 h-4 text-accent" /> Import CSV (Demo)
          </MagneticButton>
          <MagneticButton
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-sm font-semibold shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Student
          </MagneticButton>
        </div>
      </div>

      {/* Filters */}
      <div className="card-surface rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, roll no, or room..."
            className="input-field w-full rounded-xl pl-10 pr-3.5 py-2 text-sm"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {['ALL', 'A', 'B', 'G'].map((blk) => (
            <button
              key={blk}
              onClick={() => setBlockFilter(blk)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                blockFilter === blk
                  ? 'bg-accent text-accent-fg'
                  : 'bg-elevated text-ink-secondary hover:bg-muted'
              }`}
            >
              {blk === 'ALL' ? 'All Blocks' : `Block ${blk}`}
            </button>
          ))}
        </div>
      </div>

      {/* Student Table */}
      <div className="card-surface rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-accent" />
            <h3 className="text-base font-bold text-ink">
              Showing {filtered.length} of {students.length} records
            </h3>
          </div>
          <span className="text-[11px] font-mono text-ink-muted">Sample subset of 240 registered students</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-elevated text-[10px] font-mono uppercase tracking-wider text-ink-muted border-b border-line">
                <th className="px-5 py-3 font-semibold">Student</th>
                <th className="px-5 py-3 font-semibold">Roll No</th>
                <th className="px-5 py-3 font-semibold">Room</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Special Skips</th>
                <th className="px-5 py-3 font-semibold text-right">Rebate Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((s) => {
                const isDemoUser = s.rollNo === '22CS104'
                const specialSkips = isDemoUser ? demoPts.eligibleItems.length : s.baseSpecialSkipped
                const ptsBalance = isDemoUser ? demoPts.availablePoints : s.baseSpecialSkipped

                return (
                  <tr key={s.id} className="hover:bg-elevated transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-ink">
                        {s.name}{' '}
                        {isDemoUser && (
                          <span className="ml-1.5 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-accent-soft text-accent border border-accent-border">
                            Live Demo
                          </span>
                        )}
                      </p>
                      <p className="text-xs font-mono text-ink-muted">{s.phone}</p>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-ink-secondary">
                      {s.rollNo}
                    </td>
                    <td className="px-5 py-3.5 text-ink-secondary">
                      Block {s.block} · {s.room}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          s.status === 'Active'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-amber-500/15 text-amber-500'
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums font-semibold text-ink-secondary">
                      {specialSkips}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums font-bold text-accent">
                      {ptsBalance} pts
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="card-surface rounded-2xl shadow-card w-full max-w-md overflow-hidden animate-fade-up">
            <div className="px-6 py-4 border-b border-line flex items-center justify-between">
              <h3 className="text-base font-bold text-ink">Add Student Record</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg text-ink-muted hover:bg-muted"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Full Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Tanvi Deshpande"
                  className="input-field w-full rounded-xl px-3.5 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Roll No</label>
                  <input
                    required
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    placeholder="23CS099"
                    className="input-field w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Block</label>
                  <select
                    value={block}
                    onChange={(e) => setBlock(e.target.value)}
                    className="input-field w-full rounded-xl px-3.5 py-2 text-sm"
                  >
                    <option value="A">Block A</option>
                    <option value="B">Block B</option>
                    <option value="G">Block G</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Room No</label>
                  <input
                    required
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    placeholder="B-218"
                    className="input-field w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Phone</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98xxx-xxxxx"
                    className="input-field w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm font-medium text-ink-secondary hover:bg-muted rounded-xl"
                >
                  Cancel
                </button>
                <MagneticButton
                  type="submit"
                  className="px-5 py-2 text-sm font-bold text-accent-fg bg-accent hover:bg-accent-hover rounded-xl"
                >
                  Add Student
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
