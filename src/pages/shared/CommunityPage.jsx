import { useState } from 'react'
import { ArrowBigUp, CheckCircle2, Plus, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatShortDate } from '../../data/storeData'
import MagneticButton from '../../components/MagneticButton'

const STATUS_BADGE = {
  Open: 'glass-subtle text-ink-muted',
  'Under Review': 'bg-amber-500/15 text-amber-500',
  Planned: 'bg-indigo-500/15 text-indigo-400',
  Resolved: 'bg-emerald-500/15 text-emerald-500',
}

export default function CommunityPage() {
  const { role, posts, upvotedIds, pollVotes, toggleUpvote, votePoll, createPost, updatePost } = useApp()
  const [filter, setFilter] = useState('all')
  const [showNew, setShowNew] = useState(false)
  const [editId, setEditId] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [replyStatus, setReplyStatus] = useState('Under Review')

  const [form, setForm] = useState({
    type: 'poll',
    title: '',
    description: '',
    category: 'Facility Upgrade',
    anonymous: false,
    options: ['Yes', 'No'],
  })

  const canModerate = role === 'authority' || role === 'management'
  const items = posts
    .filter((p) => filter === 'all' || p.type === filter)
    .sort((a, b) => b.votes - a.votes)

  const handleCreate = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    createPost(form)
    setForm({ type: 'poll', title: '', description: '', category: 'Facility Upgrade', anonymous: false, options: ['Yes', 'No'] })
    setShowNew(false)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">Complaints &amp; Polls</h1>
          <p className="text-xs text-ink-muted mt-0.5">Most-voted concerns automatically rise to the top.</p>
        </div>
        <MagneticButton
          onClick={() => setShowNew(true)}
          className="px-3.5 py-2 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" /> New post
        </MagneticButton>
      </div>

      <div className="flex gap-1.5">
        {[
          { id: 'all', label: 'All' },
          { id: 'poll', label: 'Polls' },
          { id: 'complaint', label: 'Complaints' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setFilter(t.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
              filter === t.id ? 'bg-accent text-accent-fg' : 'glass-subtle text-ink-secondary hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3.5">
        {items.map((p) => {
          const voted = upvotedIds.includes(p.id)
          const pickedOpt = pollVotes[p.id]
          const optTotal = p.options.reduce((s, o) => s + o.votes, 0)

          return (
            <div key={p.id} className="glass rounded-2xl p-5 flex gap-4">
              <button
                onClick={() => toggleUpvote(p.id)}
                className={`shrink-0 w-12 h-14 rounded-xl border flex flex-col items-center justify-center transition-colors ${
                  voted ? 'bg-accent text-accent-fg border-accent' : 'glass-subtle text-ink-secondary hover:text-ink'
                }`}
              >
                <ArrowBigUp className={`w-4 h-4 ${voted ? 'fill-current' : ''}`} />
                <span className="text-xs font-mono font-semibold">{p.votes}</span>
              </button>

              <div className="flex-1 min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-[10px]">
                  <span className="uppercase font-semibold px-2 py-0.5 rounded-full glass-subtle text-ink-secondary">
                    {p.type}
                  </span>
                  <span className="text-ink-muted">{p.category}</span>
                  <span className={`ml-auto font-medium px-2 py-0.5 rounded-full ${STATUS_BADGE[p.status] || STATUS_BADGE.Open}`}>
                    {p.status}
                  </span>
                </div>

                <h2 className="text-sm font-semibold text-ink">{p.title}</h2>
                {p.description && <p className="text-xs text-ink-muted">{p.description}</p>}

                {p.type === 'poll' && p.options.length > 0 && (
                  <div className="space-y-1.5 pt-1 max-w-md">
                    {p.options.map((o) => {
                      const pct = optTotal ? Math.round((o.votes / optTotal) * 100) : 0
                      const picked = pickedOpt === o.id
                      return (
                        <button
                          key={o.id}
                          onClick={() => votePoll(p.id, o.id)}
                          className={`w-full relative overflow-hidden rounded-lg px-3 py-2 text-left text-xs border transition-colors ${
                            picked ? 'border-accent' : 'border-[var(--glass-border)]'
                          }`}
                        >
                          <div className={`absolute inset-y-0 left-0 ${picked ? 'bg-[var(--accent-soft)]' : 'bg-[var(--glass-hover-bg)]'}`} style={{ width: `${pct}%` }} />
                          <div className="relative flex items-center justify-between">
                            <span className="font-medium text-ink inline-flex items-center gap-1.5">
                              {picked && <CheckCircle2 className="w-3.5 h-3.5 text-accent" />}
                              {o.label}
                            </span>
                            <span className="font-mono text-ink-muted">{pct}%</span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}

                {p.reply && editId !== p.id && (
                  <div className="glass-subtle rounded-xl p-3 text-xs text-ink-secondary">
                    <span className="text-accent font-medium">Update: </span>
                    {p.reply}
                  </div>
                )}

                {canModerate && editId === p.id && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      updatePost(p.id, replyStatus, replyText)
                      setEditId(null)
                    }}
                    className="glass-subtle rounded-xl p-3 space-y-2"
                  >
                    <select value={replyStatus} onChange={(e) => setReplyStatus(e.target.value)} className="glass-input rounded-lg px-2.5 py-1.5 text-xs">
                      {['Open', 'Under Review', 'Planned', 'Resolved'].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <input value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Write official reply..." className="glass-input w-full rounded-lg px-2.5 py-1.5 text-xs" />
                    <div className="flex gap-2 justify-end">
                      <button type="button" onClick={() => setEditId(null)} className="text-xs text-ink-muted">Cancel</button>
                      <button type="submit" className="px-3 py-1 rounded-lg bg-accent text-accent-fg text-xs font-semibold">Save</button>
                    </div>
                  </form>
                )}

                <div className="flex items-center justify-between text-[11px] text-ink-muted pt-1">
                  <span className="font-mono">@{p.author} · {formatShortDate(p.createdAt)}</span>
                  {canModerate && editId !== p.id && (
                    <button
                      onClick={() => {
                        setEditId(p.id)
                        setReplyStatus(p.status)
                        setReplyText(p.reply || '')
                      }}
                      className="text-accent font-medium hover:underline"
                    >
                      Respond
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="glass-strong rounded-2xl w-full max-w-md animate-fade-in">
            <div className="px-5 py-4 border-b border-[var(--glass-border)] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">New Post</h3>
              <button onClick={() => setShowNew(false)} className="text-ink-muted hover:text-ink"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleCreate} className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {['poll', 'complaint'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm({ ...form, type: t })}
                    className={`py-1.5 rounded-lg text-xs font-medium capitalize ${
                      form.type === t ? 'bg-accent text-accent-fg' : 'glass-subtle text-ink-muted'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" className="glass-input w-full rounded-xl px-3 py-2 text-xs" />
              <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Short description" className="glass-input w-full rounded-xl px-3 py-2 text-xs" />
              {form.type === 'poll' && (
                <div className="space-y-1.5">
                  {form.options.map((opt, idx) => (
                    <input
                      key={idx}
                      required
                      value={opt}
                      onChange={(e) => {
                        const next = [...form.options]
                        next[idx] = e.target.value
                        setForm({ ...form, options: next })
                      }}
                      placeholder={`Option ${idx + 1}`}
                      className="glass-input w-full rounded-lg px-3 py-1.5 text-xs"
                    />
                  ))}
                  {form.options.length < 4 && (
                    <button type="button" onClick={() => setForm({ ...form, options: [...form.options, ''] })} className="text-[11px] text-accent font-medium">
                      + Add option
                    </button>
                  )}
                </div>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowNew(false)} className="px-3 py-1.5 text-xs text-ink-muted">Cancel</button>
                <MagneticButton type="submit" className="px-4 py-1.5 rounded-xl bg-accent text-accent-fg text-xs font-semibold">Publish</MagneticButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
