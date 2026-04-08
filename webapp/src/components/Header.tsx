import { Link } from '@tanstack/react-router'
import Logo from './misc/Logo'
import { Button } from '@heroui/react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--header-bg)] px-4 backdrop-blur-lg">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:py-4 justify-between">
        <h2 className="m-0 flex-shrink-0 text-base font-semibold tracking-tight">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm text-[var(--sea-ink)] no-underline shadow-[0_8px_24px_rgba(30,90,72,0.08)] sm:px-4 sm:py-2"
          >
            <Logo />
          </Link>
        </h2>
        <Button><a href='https://xdc.org' target='__blank'>Learn More</a></Button>
      </nav>
    </header>
  )
}
