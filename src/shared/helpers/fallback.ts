import type { SyntheticEvent } from 'react'
import fallbackImg from '../../assets/default-avatar.jpeg'

export function onImgError(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget
  if (img.dataset.fallback) return // the fallback itself failed: stop, no loop
  img.dataset.fallback = '1'
  img.src = fallbackImg
}
