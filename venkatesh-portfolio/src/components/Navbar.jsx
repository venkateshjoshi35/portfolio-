export function Navbar({ items }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[color:rgba(248,246,242,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <a
          href="#hero"
          className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-muted)]"
        >
          UX Case Study
        </a>
        <nav className="hidden items-center gap-5 text-sm font-medium text-[var(--color-muted)] md:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[var(--color-ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
