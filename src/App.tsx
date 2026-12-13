import { useEffect, useRef, useState } from 'react'
import { CharacterCard } from './components/CharacterCard'
import { CharacterModal } from './components/CharacterModal'
import { SkeletonCard } from './components/SkeletonCard'
import { useCharacters } from './hooks/useCharacters'
import { useUrlState } from './hooks/useUrlState'
import { Button } from './shared/components/Button'
import { ErrorDialog } from './shared/components/ErrorDialog'
import { NotFound } from './shared/components/NotFound'
import { SharedLayout } from './shared/SharedLayout'

export default function App() {
  const url = useUrlState()
  const { char, update } = url
  // requested page: after a failed request it stays ahead of shownPage/URL so that retry repeats it
  const [page, setPage] = useState(url.page)
  const [closed, setClosed] = useState(false) // error dialog dismissed (the error text stays inline)
  const wantUrl = useRef<number | null>(null)
  const { data, shownPage, notFound, loading, error, retry } = useCharacters(page, !url.invalid)

  const selected = data?.results.find((c) => c.id === char) ?? null
  const goTo = (n: number) => {
    wantUrl.current = n
    scrollTo(0, 0)
    if (n === page) retry()
    else setPage(n)
  }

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

  if (url.invalid || notFound)
    return (
      <SharedLayout>
        <NotFound onBack={() => update({ page: 1, char: null })} />
      </SharedLayout>
    )

  return (
    <SharedLayout>
      {(loading || data) && (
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

      {!loading && !data && (
        <div role="alert" className="max-w-md space-y-3 rounded-xl bg-red-50 p-4">
          {error && <p className="text-red-800">{error}</p>}
          <Button variant="danger" onClick={retry}>Спробувати ще раз</Button>
        </div>
      )}

      {error && !closed && <ErrorDialog message={error} onRetry={retry} onClose={() => setClosed(true)} />}
      <CharacterModal c={selected} onClose={() => update({ char: null }, true)} />
    </SharedLayout>
  )
}
