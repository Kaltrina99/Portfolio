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
    <header className="flex justify-start border-b border-slate-200 pb-4 dark:border-slate-800">
      <nav aria-label="Main navigation" className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map(({ name, route }) => {
          const isActive = pathname === route
          return (
            <Link
              key={route}
              href={route}
              aria-current={isActive ? 'page' : undefined}
              className={`site-nav-link inline-flex min-h-11 items-center py-1 text-sm font-medium transition-colors ${
                isActive
                  ? 'text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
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
