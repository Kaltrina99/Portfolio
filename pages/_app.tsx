import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import '../styles/globals.css'
import { ThemeProvider } from 'next-themes'

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class">
      <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-900 dark:text-slate-100">
        <div className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 lg:px-10 lg:py-10">
          <aside className="h-fit border-b border-slate-200 pb-6 dark:border-slate-800 lg:sticky lg:top-10 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <Sidebar />
          </aside>
          <div className="flex min-w-0 flex-col">
            <Navbar />
            <main className="flex-1">
              <Component {...pageProps} />
            </main>
            <footer className="mt-8 border-t border-slate-200 py-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              © {new Date().getFullYear()} Kaltrina Aliu
            </footer>
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default MyApp
