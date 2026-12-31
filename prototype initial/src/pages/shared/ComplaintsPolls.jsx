import { useState } from 'react'
import {
  ArrowBigUp,
  CheckCircle2,
  Flame,
  MessageSquarePlus,
  Plus,
  ShieldCheck,
  Vote,
  X,
} from 'lucide-react'
import { useMess } from '../../context/MessContext'
import { formatShortDate } from '../../data/mockData'
import MagneticButton from '../../components/MagneticButton'

const STATUS_STYLES = {
  Open: 'bg-muted text-ink-secondary border-line',
  'Under Review': 'bg-amber-500/15 text-amber-500 border-amber-500/30',
  Planned: 'bg-indigo-500/15 text-indigo-500 border-indigo-500/30',
  Resolved: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
}

const CATEGORIES = ['Facility Upgrade', 'Food Quality', 'Menu Change', 'Hygiene & Maintenance']

function CreatePostModal({ onClose }) {
  const { createPost } = useMess()
  const [type, setType] = useState('poll')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Facility Upgrade')
  const [anonymous, setAnonymous] = useState(false)
  const [options, setOptions] = useState(['Yes, approve this', 'No, keep current setup'])

  const updateOption = (idx, val) => {
    setOptions((prev) => prev.map((o, i) => (i === idx ? val : o)))
  }

  const addOption = () => {
    if (options.length < 4) setOptions((prev) => [...prev, ''])
  }

  const removeOption = (idx) => {
    if (options.length > 2) setOptions((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    createPost({ type, title, description, category, options, anonymous })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="card-surface rounded-2xl shadow-card w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-up">
        <div className="px-6 py-4 border-b border-line flex items-center justify-between sticky top-0 bg-surface z-10">
          <h3 className="text-base font-bold text-ink">Raise a Complaint or Create Poll</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-ink-muted hover:bg-muted">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-2.5 p-1 bg-elevated rounded-xl border border-line">
            <button
              type="button"
              onClick={() => setType('poll')}
              className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                type === 'poll' ? 'bg-accent text-accent-fg shadow-sm' : 'text-ink-muted'
              }`}
            >
              <Vote className="w-4 h-4" /> Create Poll
            </button>
            <button
              type="button"
              onClick={() => setType('complaint')}
              className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                type === 'complaint' ? 'bg-rose-600 text-white shadow-sm' : 'text-ink-muted'
              }`}
            >
              <MessageSquarePlus className="w-4 h-4" /> Raise Complaint
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                type === 'poll'
                  ? 'e.g., Add a ceiling fan near the water cooler?'
                  : 'e.g., Dining hall tables need cleaning after lunch rush'
              }
              className="input-field w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-field w-full rounded-xl px-3.5 py-2.5 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">Details</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain why this matters or what needs to be fixed..."
              className="input-field w-full rounded-xl px-3.5 py-2 text-sm"
            />
          </div>

          {type === 'poll' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-ink-secondary">Poll Options</label>
                {options.length < 4 && (
                  <button
                    type="button"
                    onClick={addOption}
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    + Add option
                  </button>
                )}
              </div>
              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    required
                    value={opt}
                    onChange={(e) => updateOption(idx, e.target.value)}
                    placeholder={`Option ${idx + 1}`}
                    className="input-field flex-1 rounded-xl px-3.5 py-2 text-sm"
                  />
                  {options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeOption(idx)}
                      className="p-2 text-ink-muted hover:text-rose-500 rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <label className="flex items-center gap-2 text-xs text-ink-secondary cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="rounded border-line"
            />
            Post anonymously
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-ink-secondary hover:bg-muted rounded-xl"
            >
              Cancel
            </button>
            <MagneticButton
              type="submit"
              className="px-5 py-2 text-sm font-bold text-accent-fg bg-accent hover:bg-accent-hover rounded-xl"
            >
              {type === 'poll' ? 'Publish Poll' : 'Submit Complaint'}
            </MagneticButton>
          </div>
        </form>
      </div>
    </div>
  )
}

function AuthorityActionBox({ item, onClose }) {
  const { updatePostStatus } = useMess()
  const [status, setStatus] = useState(item.status)
  const [note, setNote] = useState(item.authorityNote || '')

  const handleSave = (e) => {
    e.preventDefault()
    updatePostStatus(item.id, status, note.trim())
    onClose()
  }

  return (
    <form onSubmit={handleSave} className="mt-4 p-4 rounded-xl bg-accent-soft border border-accent-border space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-ink flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-accent" /> Official Action &amp; Response
        </span>
        <button type="button" onClick={onClose} className="text-xs text-ink-muted hover:text-ink">
          Cancel
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {['Open', 'Under Review', 'Planned', 'Resolved'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
              status === s
                ? 'bg-accent text-accent-fg border-accent'
                : 'bg-surface text-ink-secondary border-line'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <textarea
        rows={2}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Post an official update for students (e.g., Approved — installing on Saturday)..."
        className="input-field w-full rounded-xl px-3 py-2 text-xs"
      />
      <div className="flex justify-end">
        <MagneticButton
          type="submit"
          className="px-4 py-1.5 rounded-lg bg-accent hover:bg-accent-hover text-accent-fg text-xs font-bold"
        >
          Save Update
        </MagneticButton>
      </div>
    </form>
  )
}

export default function ComplaintsPolls() {
  const {
    role,
    complaintsPolls,
    upvotedIds,
    pollVotes,
    toggleUpvote,
    votePollOption,
  } = useMess()

  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('votes')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const canModerate = role === 'authority' || role === 'management'

  const filtered = complaintsPolls
    .filter((item) => {
      if (filter === 'all') return true
      if (filter === 'poll') return item.type === 'poll'
      if (filter === 'complaint') return item.type === 'complaint'
      if (filter === 'upgrade') return item.category === 'Facility Upgrade'
      return true
    })
    .sort((a, b) =>
      sortBy === 'votes' ? b.votes - a.votes : b.createdAt.localeCompare(a.createdAt)
    )

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl text-ink">Complaints &amp; Polls</h2>
          <p className="text-sm text-ink-muted mt-1">
            {canModerate
              ? 'Review trending polls and complaints — top-voted concerns rise to the top so you know what to fix or upgrade first.'
              : 'One panel to raise complaints, propose upgrades (TV, extra dustbins), and vote so the most common concerns rise to the top.'}
          </p>
        </div>

        <MagneticButton
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-accent-fg text-sm font-bold shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" /> New Complaint / Poll
        </MagneticButton>
      </div>

      {/* Filters & Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'All Posts' },
            { id: 'poll', label: 'Polls' },
            { id: 'complaint', label: 'Complaints' },
            { id: 'upgrade', label: 'Facility Upgrades' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? 'bg-accent text-accent-fg'
                  : 'card-surface text-ink-secondary hover:border-line-strong'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-ink-muted font-medium">Sort:</span>
          <button
            onClick={() => setSortBy('votes')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-semibold ${
              sortBy === 'votes'
                ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                : 'text-ink-muted hover:bg-elevated'
            }`}
          >
            <Flame className="w-3.5 h-3.5" /> Top Voted
          </button>
          <button
            onClick={() => setSortBy('newest')}
            className={`px-3 py-1.5 rounded-xl font-semibold ${
              sortBy === 'newest'
                ? 'card-surface text-ink'
                : 'text-ink-muted hover:bg-elevated'
            }`}
          >
            Newest
          </button>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {filtered.map((item, index) => {
          const isUpvoted = upvotedIds.includes(item.id)
          const userOptionId = pollVotes[item.id]
          const totalOptionVotes = item.options.reduce((s, o) => s + o.votes, 0)
          const isTopTrending = sortBy === 'votes' && index === 0 && item.votes >= 50

          return (
            <div
              key={item.id}
              className={`card-surface rounded-2xl p-5 sm:p-6 transition-all ${
                isTopTrending ? 'border-amber-500/40' : ''
              }`}
            >
              <div className="flex gap-4">
                {/* Upvote Column */}
                <button
                  onClick={() => toggleUpvote(item.id)}
                  className={`shrink-0 w-14 h-16 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                    isUpvoted
                      ? 'bg-accent text-accent-fg border-accent shadow-sm'
                      : 'bg-elevated text-ink-secondary border-line hover:border-accent-border'
                  }`}
                  title={isUpvoted ? 'Remove upvote' : 'Upvote this concern'}
                >
                  <ArrowBigUp className={`w-5 h-5 ${isUpvoted ? 'fill-current' : ''}`} />
                  <span className="text-sm font-extrabold tabular-nums leading-none mt-0.5">
                    {item.votes}
                  </span>
                </button>

                {/* Post Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {isTopTrending && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500">
                        <Flame className="w-3 h-3" /> #1 Trending
                      </span>
                    )}
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        item.type === 'poll'
                          ? 'bg-indigo-500/15 text-indigo-500'
                          : 'bg-rose-500/15 text-rose-500'
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="text-[11px] font-medium text-ink-secondary bg-elevated px-2.5 py-0.5 rounded-full border border-line">
                      {item.category}
                    </span>
                    <span
                      className={`ml-auto text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        STATUS_STYLES[item.status] || STATUS_STYLES.Open
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base sm:text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-1 text-sm text-ink-secondary leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {/* Interactive Poll Options */}
                  {item.type === 'poll' && item.options.length > 0 && (
                    <div className="mt-4 space-y-2.5 max-w-xl">
                      {item.options.map((opt) => {
                        const pct =
                          totalOptionVotes > 0
                            ? Math.round((opt.votes / totalOptionVotes) * 100)
                            : 0
                        const picked = userOptionId === opt.id

                        return (
                          <button
                            key={opt.id}
                            onClick={() => votePollOption(item.id, opt.id)}
                            className={`w-full text-left relative overflow-hidden rounded-xl border px-3.5 py-2.5 transition-all ${
                              picked
                                ? 'border-accent bg-accent-soft'
                                : 'border-line hover:border-accent-border bg-elevated'
                            }`}
                          >
                            <div
                              className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                                picked ? 'bg-accent/20' : 'bg-muted'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                            <div className="relative flex items-center justify-between gap-3 text-xs sm:text-sm">
                              <span className="font-semibold text-ink flex items-center gap-1.5">
                                {picked && <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />}
                                {opt.label}
                              </span>
                              <span className="font-mono font-bold text-ink-secondary tabular-nums shrink-0">
                                {pct}% <span className="text-ink-muted font-normal">({opt.votes})</span>
                              </span>
                            </div>
                          </button>
                        )
                      })}
                      <p className="text-[11px] font-mono text-ink-muted">
                        {totalOptionVotes} option votes · Click any option to vote
                      </p>
                    </div>
                  )}

                  {/* Official Authority Note */}
                  {item.authorityNote && editingId !== item.id && (
                    <div className="mt-4 p-3.5 rounded-xl bg-accent-soft border border-accent-border text-xs">
                      <p className="font-bold text-accent flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> Official Mess Committee Update
                      </p>
                      <p className="text-ink-secondary mt-1 leading-relaxed">
                        {item.authorityNote}
                      </p>
                    </div>
                  )}

                  {/* Authority Action Editor */}
                  {canModerate && editingId === item.id && (
                    <AuthorityActionBox item={item} onClose={() => setEditingId(null)} />
                  )}

                  {/* Footer Meta */}
                  <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>
                      Posted by <strong className="font-mono text-ink-secondary">@{item.author}</strong> ·{' '}
                      {formatShortDate(item.createdAt)}
                    </span>

                    {canModerate && editingId !== item.id && (
                      <button
                        onClick={() => setEditingId(item.id)}
                        className="text-xs font-bold text-accent bg-accent-soft hover:border-accent-border border border-transparent px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Update Status &amp; Reply
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {showCreateModal && <CreatePostModal onClose={() => setShowCreateModal(false)} />}
    </div>
  )
}
