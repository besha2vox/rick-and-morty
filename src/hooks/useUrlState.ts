import { useEffect, useState } from 'react'

type UrlState = { page: number; char: number | null; name: string; invalid: boolean }

// absent -> null; digits only and > 0 -> the number; anything else -> undefined (invalid)
function num(v: string | null) {
  if (v === null) return null
  return /^\d+$/.test(v) && Number(v) > 0 ? Number(v) : undefined
}

function read(): UrlState {
  const p = new URLSearchParams(location.search)
  const page = num(p.get('page'))
  const char = num(p.get('char'))
  const name = p.get('name')?.trim() ?? ''
  return { page: page ?? 1, char: char ?? null, name, invalid: page === undefined || char === undefined }
}

// ponytail: no router, just ?page=N[&name=X][&char=ID] kept in sync with history
export function useUrlState() {
  const [state, setState] = useState(read)

  useEffect(() => {
    const onPop = () => setState(read())
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  // replace=true: URL is edited in place (char open/close, normalizing), no new history entry
  const update = (next: Partial<Pick<UrlState, 'page' | 'char' | 'name'>>, replace = false) => {
    const n = { ...read(), ...next }
    const p = new URLSearchParams({ page: String(n.page) })
    if (n.name) p.set('name', n.name)
    if (n.char) p.set('char', String(n.char))
    const qs = `?${p}`
    if (qs !== location.search) history[replace ? 'replaceState' : 'pushState'](null, '', qs)
    setState(read())
  }

  return { ...state, update }
}
