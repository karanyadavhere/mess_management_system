import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import MagneticButton from '../../components/MagneticButton'

export default function AccountsPage() {
  const { accounts, addAccount, toggleAccountStatus, removeAccount } = useApp()
  const [username, setUsername] = useState('')
  const [role, setRole] = useState('student')
  const [detail, setDetail] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!username.trim()) return
    addAccount({ username, role, detail })
    setUsername('')
    setDetail('')
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-semibold text-ink">User Accounts</h1>
        <p className="text-xs text-ink-muted mt-0.5">Manage prototype access across all three portals.</p>
      </div>

      <form onSubmit={handleAdd} className="glass rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-2.5">
        <input required value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="glass-input rounded-xl px-3 py-2 text-xs" />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-xs">
          <option value="student">Student</option>
          <option value="authority">Authority</option>
          <option value="management">Management</option>
        </select>
        <input value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="Block / Department" className="glass-input rounded-xl px-3 py-2 text-xs" />
        <MagneticButton type="submit" className="py-2 px-3 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold inline-flex items-center justify-center gap-1.5">
          <Plus className="w-3.5 h-3.5" /> Add account
        </MagneticButton>
      </form>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--glass-border)] text-[10px] uppercase tracking-wider text-ink-muted">
                <th className="px-4 py-3">Username</th>
                <th className="px-4 py-3">Portal</th>
                <th className="px-4 py-3">Detail</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--glass-border)]">
              {accounts.map((a) => (
                <tr key={a.id} className="hover:bg-[var(--glass-hover-bg)]">
                  <td className="px-4 py-3 font-mono font-medium text-ink">@{a.username}</td>
                  <td className="px-4 py-3 capitalize text-ink-secondary">{a.role}</td>
                  <td className="px-4 py-3 text-ink-muted">{a.detail}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleAccountStatus(a.id)}
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                        a.status === 'Active' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'
                      }`}
                    >
                      {a.status}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => removeAccount(a.id)} className="text-ink-muted hover:text-rose-500">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
