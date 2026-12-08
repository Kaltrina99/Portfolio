import Link from 'next/link'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data'

const experienceHighlights = [
  {
    role: 'Software Developer',
    company: 'Swiss GRC',
    detail: 'Contributing to the GRCToolbox with React, .NET, and SharePoint.',
  },
  {
    role: 'Freelance Developer',
    company: 'Client projects',
    detail: 'Building solutions with .NET and React across different technologies and stacks.',
  },
  {
    role: 'Software Developer',
    company: 'AlbiSoft GmbH',
    detail: 'Improved a .NET 6 and Blazor application and helped move a platform from Windows Forms to the web.',
  },
]

const Home = () => (
  <div className="space-y-14 px-5 py-7 sm:px-10 sm:py-10">
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-6 dark:from-slate-800 dark:via-slate-900 dark:to-indigo-950 sm:p-10">
      <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10" />
      <div className="relative max-w-3xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-700 dark:border-indigo-900 dark:bg-slate-900/80 dark:text-indigo-300">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
          Full-stack software developer
        </p>
        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Building thoughtful software with <span className="text-indigo-600 dark:text-indigo-400">React &amp; .NET.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
          I design, build, and improve web applications across the stack. My work spans product development, client projects, and modernizing existing applications.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline">
            Explore projects
          </Link>
          <Link href="/resume" className="rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:text-indigo-300">
            View experience
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-500 dark:text-slate-400" aria-label="Core technologies">
          <span>React</span><span aria-hidden="true">·</span><span>.NET</span><span aria-hidden="true">·</span><span>SQL</span><span aria-hidden="true">·</span><span>ASP.NET Core</span>
        </div>
      </div>
    </section>

    <section aria-labelledby="experience-highlights-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">What I do</p>
          <h2 id="experience-highlights-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Recent experience</h2>
        </div>
        <Link href="/resume" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:hover:text-indigo-200">
          Full background <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {experienceHighlights.map(({ role, company, detail }) => (
          <article key={company} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-300">{company}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">{role}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{detail}</p>
          </article>
        ))}
      </div>
    </section>

    <section aria-labelledby="featured-projects-heading">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Selected work</p>
          <h2 id="featured-projects-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Projects</h2>
        </div>
        <Link href="/projects" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:hover:text-indigo-200">
          All projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.slice(0, 3).map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  </div>
)

export default Home
