import Link from 'next/link'
import { useRouter } from 'next/router'

const links = [
  { name: 'About', route: '/' },
  { name: 'Projects', route: '/projects' },
  { name: 'Resume', route: '/resume' },
]

const Navbar = () => {
  const { pathname } = useRouter()

  return (
    <header className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-slate-900 dark:text-white">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-indigo-600 text-sm text-white">K</span>
        Kaltrina Aliu
      </Link>
      <nav aria-label="Main navigation" className="flex flex-wrap gap-1">
        {links.map(({ name, route }) => {
          const isActive = pathname === route
          return (
            <Link
              key={route}
              href={route}
              aria-current={isActive ? 'page' : undefined}
              className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              {name}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}

export default Navbar
