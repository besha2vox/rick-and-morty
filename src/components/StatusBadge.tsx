import type { Character } from '../shared/types'
import { statusColor } from '../themes/status'

export function StatusBadge({ status, className = '' }: { status: Character['status']; className?: string }) {
  return (
    <p className={`flex items-center gap-2 ${className}`}>
      <span className={`size-2.5 rounded-full ${statusColor[status]}`} />
      {status}
    </p>
  )
}
