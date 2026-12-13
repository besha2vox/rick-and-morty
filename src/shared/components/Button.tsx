import type { ButtonHTMLAttributes } from 'react'

const variants = {
  primary: 'bg-accent enabled:hover:bg-accent-hover',
  danger: 'bg-bad enabled:hover:bg-bad/85',
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return <button {...props} className={`rounded-lg px-4 py-2 text-on-accent focus-visible:ring-2 focus-visible:ring-accent-hover focus-visible:ring-offset-2 focus-visible:ring-offset-page focus-visible:outline-none disabled:opacity-40 ${variants[variant]} ${className}`} />
}
