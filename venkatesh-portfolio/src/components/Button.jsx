export function Button({ children, href = '#', variant = 'primary' }) {
  const variants = {
    primary:
      'bg-[var(--color-ink)] text-[var(--color-surface)] shadow-[0_20px_45px_rgba(13,18,31,0.14)] hover:-translate-y-0.5',
    secondary:
      'bg-[var(--color-surface)] text-[var(--color-ink)] ring-1 ring-[var(--color-border)] hover:bg-[var(--color-panel)]',
  }

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-[0.02em] transition duration-300 ${variants[variant]}`}
    >
      {children}
    </a>
  )
}
