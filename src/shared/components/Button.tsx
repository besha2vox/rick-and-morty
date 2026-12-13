import type { ButtonHTMLAttributes } from 'react'

const variants = {
  primary: 'bg-emerald-600 enabled:hover:bg-emerald-700',
  danger: 'bg-red-600 enabled:hover:bg-red-700',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return <button {...props} className={`rounded-lg px-4 py-2 text-white disabled:opacity-40 ${variants[variant]} ${className}`} />
}
