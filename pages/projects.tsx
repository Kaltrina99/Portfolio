import { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import ProjectNavbar from '../components/ProjectNavbar'
import { githubRepositories, projects as projectData } from '../data'
import { Category } from '../type'

const Projects = () => {
  const [active, setActive] = useState<Category | 'All'>('All')
  const [repositorySearch, setRepositorySearch] = useState('')
  const projects = useMemo(
    () => active === 'All' ? projectData : projectData.filter((project) => project.category.includes(active)),
    [active]
  )
  const repositories = useMemo(() => {
    const search = repositorySearch.trim().toLowerCase()
    return githubRepositories.filter((repository) => !search || `${repository.name} ${repository.description || ''}`.toLowerCase().includes(search))
  }, [repositorySearch])

  return (
    <div className="space-y-12 py-8 sm:py-10">
      <header className="reveal border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Selected work</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">Projects</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
          A selection of work across web and mobile development, from survey tools to e-commerce.
        </p>
      </header>

      <section aria-labelledby="repositories-heading" className="reveal reveal-delay-1">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Public source code</p>
            <h2 id="repositories-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">GitHub repositories</h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{githubRepositories.length} public repositories</p>
        </div>
        <p className="mb-5 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Browse my public GitHub repositories.
        </p>
        <div className="mb-5">
          <label htmlFor="repository-search" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">Search repositories</label>
          <input
            id="repository-search"
            type="search"
            value={repositorySearch}
            onChange={(event) => setRepositorySearch(event.target.value)}
            placeholder="Name or description"
            className="w-full border border-slate-300 bg-transparent px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline dark:border-slate-700 dark:text-white"
          />
        </div>

        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400" aria-live="polite">
          Showing {repositories.length} of {githubRepositories.length} repositories
        </p>
        {repositories.length > 0 ? (
          <ul className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {repositories.map((repository, index) => (
              <li key={repository.name} className="reveal-row flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6" style={{ animationDelay: `${Math.min(index * 28, 220)}ms` }}>
                <div>
                  <h3 className="font-medium text-slate-900 dark:text-white">
                    <a href={repository.url} target="_blank" rel="noreferrer" className="underline decoration-slate-300 underline-offset-4 hover:text-indigo-700 focus-visible:outline dark:decoration-slate-700 dark:hover:text-indigo-300">
                      {repository.name}
                    </a>
                  </h3>
                  {repository.description && <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{repository.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="border-y border-slate-200 py-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
            No repositories match that search.
          </p>
        )}
      </section>

      <section aria-labelledby="selected-projects-heading" className="reveal reveal-delay-2">
        <div className="mb-5">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Selected work</p>
          <h2 id="selected-projects-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Project details</h2>
        </div>
        <ProjectNavbar handlerFilterCategory={setActive} active={active} />

        {projects.length > 0 ? (
          <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        ) : (
          <p className="mt-5 border-y border-slate-200 py-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
            No projects match this category yet.
          </p>
        )}
      </section>
    </div>
  )
}

export default Projects
