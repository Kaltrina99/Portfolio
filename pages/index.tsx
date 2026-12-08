import Link from 'next/link'
import ProjectCard from '../components/ProjectCard'
import { experiences, projects } from '../data'

const Home = () => (
  <div className="space-y-14 py-8 sm:py-10">
    <section className="reveal border-b border-slate-200 pb-10 dark:border-slate-800">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Software developer · Pristina, Kosovo</p>
        <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          From Windows Forms to full-stack web apps.
        </h1>
        <span aria-hidden="true" className="hero-rule mt-5 block h-[3px] w-16 bg-indigo-600 dark:bg-indigo-400" />
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          I’ve worked on Windows desktop software, e-commerce, survey tools, and real-time chat. Today, I build with React and .NET across product teams and freelance projects.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/projects" className="text-sm font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:decoration-indigo-700 dark:hover:text-indigo-200">
            See selected work
          </Link>
          <Link href="/resume" className="text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-indigo-700 focus-visible:outline dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-indigo-300">
            Read my experience
          </Link>
        </div>
      </div>
    </section>

    <section aria-labelledby="experience-highlights-heading" className="reveal reveal-delay-1">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Work</p>
          <h2 id="experience-highlights-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Recent experience</h2>
        </div>
        <Link href="/resume" className="text-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:decoration-indigo-700 dark:hover:text-indigo-200">
          Full history
        </Link>
      </div>
      <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {experiences.slice(0, 3).map(({ role, company, period, highlights }, index) => (
          <article key={company} className="reveal-row grid gap-2 py-5 sm:grid-cols-[minmax(150px,0.7fr)_2fr] sm:gap-8" style={{ animationDelay: `${index * 70}ms` }}>
            <div>
              <p className="font-medium text-slate-900 dark:text-white">{company}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{period}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-slate-900 dark:text-slate-100">{role}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{highlights[0]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section aria-labelledby="featured-projects-heading" className="reveal reveal-delay-2">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Selected work</p>
          <h2 id="featured-projects-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">A few projects</h2>
        </div>
        <Link href="/projects" className="text-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:decoration-indigo-700 dark:hover:text-indigo-200">
          All projects
        </Link>
      </div>
      <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {projects.slice(0, 3).map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  </div>
)

export default Home
