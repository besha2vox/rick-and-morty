import type { ReactNode } from 'react'
import { ThemeToggle } from './components/ThemeToggle'

export function SharedLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-7xl p-6">
      <header className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Rick and Morty</h1>
        <ThemeToggle />
      </header>
      {children}
    </main>
  )
}
