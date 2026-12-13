import { useEffect, useState } from 'react'
import type { CharactersResponse } from '../shared/types'

class HttpError extends Error {}

export function useCharacters(page: number, enabled = true) {
  const [data, setData] = useState<CharactersResponse | null>(null)
  const [shownPage, setShownPage] = useState(page)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!enabled) return
    const ctrl = new AbortController()
    setLoading(true)
    setError(null)
    setNotFound(false)
    fetch(`https://rickandmortyapi.com/api/character?page=${page}`, { signal: ctrl.signal })
      .then(async (res) => {
        if (!res.ok) {
          // the API answers an out-of-range page with 404 {"error":"There is nothing here"};
          // any other 404 (wrong endpoint, proxy, CDN) is a real error
          const body = res.status === 404 && page > 1 ? await res.json().catch(() => null) : null
          if (body?.error === 'There is nothing here') return null
          throw new HttpError(`Сервер відповів зі статусом ${res.status}. Спробуйте ще раз пізніше.`)
        }
        return res.json() as Promise<CharactersResponse>
      })
      .then((json) => {
        if (json) {
          setData(json)
          setShownPage(page)
        } else setNotFound(true)
        setLoading(false)
      })
      .catch((e: unknown) => {
        if (ctrl.signal.aborted) return
        setError(
          e instanceof HttpError
            ? e.message
            : e instanceof SyntaxError // 200 with a non-JSON body (proxy, captive portal, CDN page)
              ? 'Сервер повернув неочікувану відповідь. Спробуйте ще раз.'
              : 'Не вдалося з’єднатися з сервером. Перевірте інтернет-з’єднання.', // TypeError, dropped connection, etc.
        )
        setLoading(false)
      })
    return () => ctrl.abort()
  }, [page, attempt, enabled])

  return { data, shownPage, notFound, loading, error, retry: () => setAttempt((a) => a + 1) }
}
