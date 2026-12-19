import { Link } from 'react-router-dom'
import { cn } from '../lib/motion'

interface BlueprintButtonProps {
  to: string
  children: string
  className?: string
}

/** The site's primary action: a drafted outline with two corner marks, tinted on hover. */
export function BlueprintButton({ to, children, className }: BlueprintButtonProps) {
  return (
    <Link
      to={to}
      className={cn(
        'group relative inline-flex items-center gap-4 whitespace-nowrap border border-bp-cyan/60 px-5 py-4 transition-colors hover:border-bp-cyan hover:bg-bp-cyan/10 sm:px-8',
        className
      )}
    >
      <span aria-hidden="true" className="absolute -left-px -top-px h-2 w-2 border-l border-t border-bp-cyan" />
      <span aria-hidden="true" className="absolute -bottom-px -right-px h-2 w-2 border-b border-r border-bp-cyan" />
      <span className="bp-label text-[11px] !text-bp-text">{children}</span>
      <span aria-hidden="true" className="text-bp-cyan transition-transform group-hover:translate-x-1">→</span>
    </Link>
  )
}
