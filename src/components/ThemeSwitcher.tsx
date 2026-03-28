import { useTheme, type Theme } from '../context/ThemeContext'
import '../styles/ThemeSwitcher.css'

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const themes: Theme[] = ['midnight', 'emerald', 'solarized']

  return (
    <div className="theme-switcher">
      <label htmlFor="theme-select" className="theme-label">Theme:</label>
      <select
        id="theme-select"
        value={theme}
        onChange={(e) => setTheme(e.target.value as Theme)}
        className="theme-select"
      >
        {themes.map((t) => (
          <option key={t} value={t}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </option>
        ))}
      </select>
    </div>
  )
}
