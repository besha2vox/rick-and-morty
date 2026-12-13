import type { CharactersResponse } from '../shared/types'

export class HttpError extends Error {}

// null = API has nothing for this query: no name matches or page out of range (404 "There is nothing here")
export async function fetchCharacters(
  { page, name }: { page: number; name: string },
  signal: AbortSignal,
): Promise<CharactersResponse | null> {
  const qs = new URLSearchParams({ page: String(page) })
  if (name) qs.set('name', name)
  const res = await fetch(`https://rickandmortyapi.com/api/character?${qs}`, { signal })
  if (!res.ok) {
    // any other 404 (wrong endpoint, proxy, CDN) is a real error
    const body = res.status === 404 ? await res.json().catch(() => null) : null
    if (body?.error === 'There is nothing here') return null
    throw new HttpError(`Сервер відповів зі статусом ${res.status}. Спробуйте ще раз пізніше.`)
  }
  return res.json()
}
