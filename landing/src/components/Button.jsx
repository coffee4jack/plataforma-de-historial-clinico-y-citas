export default function Button({ href = '#', soft = false, dark = false, small = false, compact = false, children, className = '' }) {
  const sizeClasses = compact ? 'px-4 py-1.5 text-xs' : small ? 'px-5 py-2 text-sm' : 'px-8 py-3.5 text-[15px]'
  const styleClasses = dark
    ? 'bg-ink text-white shadow-none hover:bg-black/80'
    : soft
      ? 'bg-white/10 text-white hover:bg-white/20'
      : 'bg-accent text-white shadow-[0_8px_24px_-8px_rgba(0,113,227,0.8)] hover:bg-accent-hover'

  return (
    <a
      href={href}
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${sizeClasses} ${styleClasses} ${className}`}
    >
      {children}
    </a>
  )
}
