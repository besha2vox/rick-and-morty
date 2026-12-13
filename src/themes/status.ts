import type { Character } from '../shared/types'

export const statusColor: Record<Character['status'], string> = {
  Alive: 'bg-green-500',
  Dead: 'bg-red-500',
  unknown: 'bg-gray-400',
}
