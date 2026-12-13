import type { ReactNode } from 'react'
import { ThemeToggle } from './components/ThemeToggle'

type Props = { search: ReactNode; onHome: () => void; children: ReactNode }

// fixed header: its height (h-28 / sm:h-20) and main's top padding (pt-32 / sm:pt-24) go together
export function SharedLayout({ search, onHome, children }: Props) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-10 h-28 border-b border-comment/30 bg-page/90 backdrop-blur sm:h-20">
        {/* mobile: logo + toggle, search below; sm+: 1fr_auto_1fr keeps search in the true center */}
        <div className="mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] content-center items-center gap-x-4 gap-y-2 px-6 sm:grid-cols-[1fr_auto_1fr]">
          <h1 className="justify-self-start">
            <a
              href="?page=1"
              onClick={(e) => {
                e.preventDefault()
                onHome()
              }}
              title="На першу сторінку"
              className="block rounded focus-visible:ring-2 focus-visible:ring-accent-hover focus-visible:outline-none"
            >
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Rick and Morty" className="h-9 w-auto sm:h-12" />
            </a>
          </h1>
          <div className="col-span-2 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:w-md">{search}</div>
          <div className="col-start-2 row-start-1 justify-self-end sm:col-start-3">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto min-h-screen max-w-7xl px-6 pt-32 pb-6 sm:pt-24">{children}</main>
    </>
  )
}
