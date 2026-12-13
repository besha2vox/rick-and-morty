import { useEffect, useState } from 'react'

type Props = { value: string; page: number; onSearch: (name: string) => void }

// value: applied search (from the URL); onSearch fires 400 ms after the last keystroke with the trimmed text
export function SearchInput({ value, page, onSearch }: Props) {
  const [query, setQuery] = useState(value)

  // back/forward, «Очистити пошук» or a page change: the input shows the applied search again,
  // which also cancels a pending search (the timer below is re-armed with query === value).
  // The functional form keeps a trailing space the user is still typing («Rick |» → «Rick Sanchez»).
  useEffect(() => setQuery((q) => (q.trim() === value ? q : value)), [value, page])
  useEffect(() => {
    const t = setTimeout(() => {
      if (query.trim() !== value) onSearch(query.trim())
    }, 400)
    return () => clearTimeout(t)
  }, [query, value])

  return (
    <label className="mb-6 flex max-w-md flex-col gap-1">
      <span className="text-sm font-medium text-muted">Пошук за іменем</span>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ім’я англійською, наприклад Rick"
        className="rounded-lg border border-comment bg-field px-3 py-2 text-fg outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent-hover/40"
      />
    </label>
  )
}
