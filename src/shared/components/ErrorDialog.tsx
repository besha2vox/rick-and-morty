import { Button } from './Button'
import { CloseButton } from './CloseButton'
import { Modal } from './Modal'

export function ErrorDialog({ message, onRetry, onClose }: { message: string; onRetry: () => void; onClose: () => void }) {
  return (
    <Modal onClose={onClose} labelledBy="err-title" className="max-w-sm text-center">
      <div className="p-6">
        <CloseButton />
        <h2 id="err-title" className="mb-2 text-lg font-semibold text-red-700">Помилка завантаження</h2>
        <p className="mb-5 text-sm text-gray-700">{message}</p>
        <Button variant="danger" onClick={onRetry}>Спробувати ще раз</Button>
      </div>
    </Modal>
  )
}
