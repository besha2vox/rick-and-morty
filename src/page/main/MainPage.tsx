import { useEffect, useRef, useState } from 'react'
import { CharacterCard } from '../../components/CharacterCard'
import { CharacterModal } from '../../components/CharacterModal'
import { SkeletonCard } from '../../components/SkeletonCard'
import { useCharacters } from '../../hooks/useCharacters'
import { useUrlState } from '../../hooks/useUrlState'
import { Button } from '../../shared/components/Button'
import { ErrorDialog } from '../../shared/components/ErrorDialog'
import { NotFound } from '../../shared/components/NotFound'
import { SharedLayout } from '../../shared/SharedLayout'
import { SearchInput } from './SearchInput'

export function MainPage() {
  const url = useUrlState()
  const { char, update } = url
  // requested page: after a failed request it stays ahead of shownPage/URL so that retry repeats it
  const [page, setPage] = useState(url.page)
  const [closed, setClosed] = useState(false) // error dialog dismissed (the error text stays inline)
  const wantUrl = useRef<number | null>(null)
  const { data, shownPage, notFound, loading, error, retry } = useCharacters(page, url.name, !url.invalid)

  const selected = data?.results.find((c) => c.id === char) ?? null
  const goTo = (n: number) => {
    wantUrl.current = n
    scrollTo(0, 0)
    if (n === page) retry()
    else setPage(n)
  }

  // a new search (or clearing it) always starts from page 1
  const search = (name: string) => {
    wantUrl.current = null
    setPage(1) // also when url.page is already 1 but a failed request left page ahead
    update({ name, page: 1, char: null })
  }

  // logo: first catalog page, search cleared, back to the top
  const home = () => {
    search('')
    scrollTo(0, 0)
  }
  const layout = { search: <SearchInput value={url.name} page={page} onSearch={search} />, onHome: home }

  useEffect(() => setClosed(false), [error])
  useEffect(() => {
    // browser back/forward or first render: URL is the source of truth
    wantUrl.current = null
    setPage(url.page)
  }, [url.page])
  useEffect(() => {
    if (!url.invalid) update({}, true) // normalize URL to ?page=N on first load
  }, [])
  useEffect(() => {
    // requested page loaded: now put it in the URL (a failed request leaves the URL on the shown page)
    if (!loading && wantUrl.current === shownPage) {
      wantUrl.current = null
      update({ page: shownPage, char: null })
    }
  }, [loading, shownPage])
  useEffect(() => {
    // ?char=ID that is not on the loaded page: drop it (only when data really belongs to the URL page)
    if (data && !loading && char && !selected && page === url.page && shownPage === page) update({ char: null }, true)
  }, [data, loading, char, selected, page, url.page, shownPage])

  // 404 on page > 1 means the page is out of range (also for a search), not «no such name»
  if (url.invalid || (notFound && (!url.name || page > 1)))
    return (
      <SharedLayout {...layout}>
        <NotFound onBack={() => update({ page: 1, char: null })} />
      </SharedLayout>
    )

  return (
    <SharedLayout {...layout}>
      {notFound && !loading && (
        <div role="status" className="flex max-w-md flex-col items-start gap-3 rounded-xl bg-surface p-4 shadow-sm">
          <p>Персонажів з іменем «{url.name}» не знайдено.</p>
          {/[а-яіїєґё]/i.test(url.name) && (
            // API stores names in English only, Cyrillic never matches
            <p className="text-sm text-muted">Імена в базі лише англійською, спробуйте, наприклад, «Rick».</p>
          )}
          <Button onClick={() => search('')}>Очистити пошук</Button>
        </div>
      )}

      {(loading || data) && !notFound && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy={loading}>
            {loading
              ? Array.from({ length: 20 }, (_, i) => <SkeletonCard key={i} />)
              : data?.results.map((c) => <CharacterCard key={c.id} c={c} onOpen={(c) => update({ char: c.id }, true)} />)}
          </div>
          {data && (
            // pager stays mounted while loading (buttons disabled) so the layout does not jump
            <nav className="mt-8 flex items-center justify-center gap-4">
              <Button disabled={!data.info.prev || !!selected || loading} onClick={() => goTo(shownPage - 1)}>
                Попередня
              </Button>
              <span>Сторінка {shownPage} з {data.info.pages}</span>
              <Button disabled={!data.info.next || !!selected || loading} onClick={() => goTo(shownPage + 1)}>
                Наступна
              </Button>
            </nav>
          )}
        </>
      )}

      {!loading && !data && !notFound && (
        <div role="alert" className="max-w-md space-y-3 rounded-xl border-2 border-bad bg-surface p-4">
          {error && <p>{error}</p>}
          <Button variant="danger" onClick={retry}>Спробувати ще раз</Button>
        </div>
      )}

      {error && !closed && <ErrorDialog message={error} onRetry={retry} onClose={() => setClosed(true)} />}
      <CharacterModal c={selected} onClose={() => update({ char: null }, true)} />
    </SharedLayout>
  )
}
