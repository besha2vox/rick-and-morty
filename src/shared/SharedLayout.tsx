import type { ReactNode } from 'react'

export function SharedLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-7xl bg-gray-50 p-6">
      <h1 className="mb-6 text-3xl font-bold">Rick and Morty</h1>
      {children}
    </main>
  )
}
