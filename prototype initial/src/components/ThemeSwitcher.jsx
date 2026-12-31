import { Moon, Sun } from 'lucide-react'
import { useMess } from '../context/MessContext'

export default function ThemeSwitcher({ compact = false }) {
  const { theme, toggleTheme } = useMess()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`flex items-center gap-2 rounded-xl border border-line bg-elevated hover:bg-muted text-ink-secondary hover:text-ink transition-colors ${
        compact ? 'p-2.5' : 'px-3 py-2 text-xs font-semibold'
      }`}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400" />
      ) : (
        <Moon className="w-4 h-4 text-accent" />
      )}
      {!compact && <span className="hidden sm:inline">{isDark ? 'Dark' : 'Light'}</span>}
    </button>
  )
}
