import { useEffect, useRef, type ReactNode } from 'react'

type Props = { open?: boolean; onClose: () => void; labelledBy: string; className?: string; children: ReactNode }

// native <dialog>: Esc, focus trap and backdrop come from the browser; a click on the backdrop closes it
export function Modal({ open = true, onClose, labelledBy, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-labelledby={labelledBy}
      className={`relative m-auto w-full overflow-hidden rounded-xl bg-surface p-0 text-fg shadow-xl backdrop:bg-black/60 ${className}`}
    >
      {children}
    </dialog>
  )
}
