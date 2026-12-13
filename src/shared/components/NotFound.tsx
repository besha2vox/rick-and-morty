import { Button } from './Button'

export function NotFound({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="text-6xl font-bold">404</p>
      <p className="text-gray-600">Сторінку не знайдено</p>
      <Button onClick={onBack}>На головну</Button>
    </div>
  )
}
