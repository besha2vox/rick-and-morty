import { useEffect, useState } from 'react'
import { fetchCharacters, HttpError } from '../api/characters'
import type { CharactersResponse } from '../shared/types'

type Loaded = { data: CharactersResponse; page: number; name: string }
type Done = { key: string; notFound: boolean; error: string | null }

// Every result is stored with the request it belongs to; loading/notFound/error/data are derived
// for the current request during render, so a stale result never shows up for one frame.
export function useCharacters(page: number, name: string, enabled = true) {
  const [loaded, setLoaded] = useState<Loaded | null>(null) // last successful page
  const [done, setDone] = useState<Done | null>(null) // outcome of the last finished request
  const [attempt, setAttempt] = useState(0)
  const key = `${page}|${name}|${attempt}`

  useEffect(() => {
    if (!enabled) return
    const ctrl = new AbortController()
    fetchCharacters({ page, name }, ctrl.signal)
      .then((json) => {
        if (ctrl.signal.aborted) return
        if (json) setLoaded({ data: json, page, name })
        setDone({ key, notFound: !json, error: null })
      })
      .catch((e: unknown) => {
        if (ctrl.signal.aborted) return
        const error =
          e instanceof HttpError
            ? e.message
            : e instanceof SyntaxError // 200 with a non-JSON body (proxy, captive portal, CDN page)
              ? 'Сервер повернув неочікувану відповідь. Спробуйте ще раз.'
              : 'Не вдалося з’єднатися з сервером. Перевірте інтернет-з’єднання.' // TypeError, dropped connection, etc.
        setDone({ key, notFound: false, error })
      })
    return () => ctrl.abort()
  }, [key, enabled])

  const loading = done?.key !== key
  // results of another search are not shown under the new name (not even while loading or after an error)
  const fresh = loaded?.name === name ? loaded : null
  return {
    data: fresh?.data ?? null,
    shownPage: fresh?.page ?? 0,
    notFound: !loading && !!done?.notFound,
    loading,
    error: loading ? null : (done?.error ?? null),
    retry: () => setAttempt((a) => a + 1),
  }
}
