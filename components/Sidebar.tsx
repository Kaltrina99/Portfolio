import Image from 'next/image'
import { useTheme } from 'next-themes'
import { AiFillGithub, AiFillLinkedin, AiFillCodepenSquare, AiFillCode } from 'react-icons/ai'

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaltrina-aliu/', Icon: AiFillLinkedin },
  { label: 'GitHub', href: 'https://github.com/Kaltrina99', Icon: AiFillGithub },
  { label: 'CodePen', href: 'https://codepen.io/Kaltrina99', Icon: AiFillCodepenSquare },
  { label: 'freeCodeCamp', href: 'https://www.freecodecamp.org/kaltrinaaliu', Icon: AiFillCode },
]

const Sidebar = () => {
  const { resolvedTheme, setTheme } = useTheme()
  const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <section className="sm:flex sm:items-center sm:gap-5 lg:block">
      <div className="flex items-center gap-4 sm:flex-1 lg:block">
        <Image
          src="/avatar.gif"
          alt="Portrait of Kaltrina Aliu"
          className="h-20 w-20 rounded-2xl object-cover sm:h-24 sm:w-24 lg:mx-auto lg:h-32 lg:w-32"
          width={128}
          height={128}
          priority
        />
        <div className="lg:mt-5 lg:text-center">
          <p className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">Kaltrina Aliu</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Software developer</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Pristina, Kosovo</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 sm:mt-0 lg:mt-6 lg:flex-col">
        <ul aria-label="Social profiles" className="flex items-center gap-2">
          {socialLinks.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center text-lg text-slate-500 transition-colors hover:text-indigo-700 focus-visible:outline dark:text-slate-400 dark:hover:text-indigo-300"
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/assets/KaltrinaALIU_CV.pdf"
          download="KaltrinaALIU_CV.pdf"
          className="text-sm font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:decoration-indigo-700 dark:hover:text-indigo-200"
        >
          Download CV
        </a>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:mt-5 lg:grid-cols-1">
        <a
          href="mailto:kaltrina99a@hotmail.com"
          className="text-sm font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-indigo-700 focus-visible:outline dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-indigo-300"
        >
          Contact
        </a>
        <button
          type="button"
          onClick={() => setTheme(nextTheme)}
          aria-label={`Switch to ${nextTheme} theme`}
          className="text-sm font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-indigo-700 focus-visible:outline dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-indigo-300"
        >
          {nextTheme === 'dark' ? 'Dark theme' : 'Light theme'}
        </button>
      </div>
    </section>
  )
}

export default Sidebar
