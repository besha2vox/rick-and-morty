import { useState } from 'react'

const root = document.documentElement

// the theme itself lives in CSS variables keyed on <html data-theme>; the initial value comes from index.html
export function ThemeToggle() {
  const [theme, setTheme] = useState(root.dataset.theme)
  const dark = theme === 'dark'
  const label = dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'

  const toggle = () => {
    // read the DOM, not the render closure: two fast clicks before a re-render would both see the old theme
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = t
    setTheme(t)
    try {
      localStorage.setItem('theme', t)
    } catch {} // storage blocked: the theme still switches, just not remembered
  }

  return (
    <button
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-10 place-items-center rounded-full text-fg hover:bg-surface focus-visible:ring-2 focus-visible:ring-accent-hover focus-visible:outline-none"
    >
      {/* SVG, not ☀/☾ glyphs: fonts draw ☀ as a color emoji and ☾ tiny */}
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  )
}
