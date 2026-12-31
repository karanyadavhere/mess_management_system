import { useState } from 'react'
import { Plus, Search, Upload, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import MagneticButton from '../../components/MagneticButton'

export default function StudentsPage() {
  const { students, addStudent, importDemoStudents } = useApp()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', rollNo: '', block: 'B', room: '', phone: '' })

  const rows = students.filter((s) => {
    const q = query.toLowerCase()
    return s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q) || s.room.toLowerCase().includes(q)
  })

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.name || !form.rollNo || !form.room) return
    addStudent(form)
    setForm({ name: '', rollNo: '', block: 'B', room: '', phone: '' })
    setOpen(false)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">Student Records</h1>
          <p className="text-xs text-ink-muted mt-0.5">Hostel directory collected from authorities.</p>
        </div>
        <div className="flex gap-2">
          <MagneticButton onClick={importDemoStudents} className="px-3.5 py-2 rounded-xl glass-subtle hover:border-[var(--accent-border)] text-xs font-medium text-ink-secondary inline-flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5" /> Import CSV
          </MagneticButton>
          <MagneticButton onClick={() => setOpen(true)} className="px-3.5 py-2 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold inline-flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Add student
          </MagneticButton>
        </div>
      </div>

      <div className="relative max-w-xs">
        <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, roll, room..."
          className="glass-input w-full rounded-xl pl-9 pr-3 py-2 text-xs"
        />
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--glass-border)] text-[10px] uppercase tracking-wider text-ink-muted">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Roll No</th>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Special Skips</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--glass-border)]">
              {rows.map((s) => (
                <tr key={s.id} className="hover:bg-[var(--glass-hover-bg)]">
                  <td className="px-4 py-3 font-medium text-ink">{s.name}</td>
                  <td className="px-4 py-3 font-mono text-ink-secondary">{s.rollNo}</td>
                  <td className="px-4 py-3 text-ink-secondary">{s.room}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${s.status === 'Active' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-accent">{s.specialSkips} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="glass-strong rounded-2xl w-full max-w-sm animate-fade-in">
            <div className="px-5 py-4 border-b border-[var(--glass-border)] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">Add Student</h3>
              <button onClick={() => setOpen(false)} className="text-ink-muted hover:text-ink"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleAdd} className="p-5 space-y-3">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="glass-input w-full rounded-xl px-3 py-2 text-xs" />
              <div className="grid grid-cols-2 gap-2.5">
                <input required value={form.rollNo} onChange={(e) => setForm({ ...form, rollNo: e.target.value })} placeholder="Roll no" className="glass-input rounded-xl px-3 py-2 text-xs" />
                <input required value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} placeholder="Room" className="glass-input rounded-xl px-3 py-2 text-xs" />
              </div>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone (optional)" className="glass-input w-full rounded-xl px-3 py-2 text-xs" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setOpen(false)} className="px-3 py-1.5 text-xs text-ink-muted">Cancel</button>
                <MagneticButton type="submit" className="px-4 py-1.5 rounded-xl bg-accent text-accent-fg text-xs font-semibold">Add</MagneticButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
