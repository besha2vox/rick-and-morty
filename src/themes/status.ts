import type { Character } from '../shared/types'

export const statusColor: Record<Character['status'], string> = {
  Alive: 'bg-ok',
  Dead: 'bg-bad',
  unknown: 'bg-muted',
}
