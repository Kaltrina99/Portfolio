import { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import ProjectNavbar from '../components/ProjectNavbar'
import { projects as projectData } from '../data'
import { Category } from '../type'

const Projects = () => {
  const [active, setActive] = useState<Category | 'All'>('All')
  const projects = useMemo(
    () => active === 'All' ? projectData : projectData.filter((project) => project.category.includes(active)),
    [active]
  )

  return (
    <div className="space-y-8 px-5 py-8 sm:px-10 sm:py-10">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">Selected work</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Projects</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
          A selection of applications and projects built across web and mobile technologies.
        </p>
      </header>

      <ProjectNavbar handlerFilterCategory={setActive} active={active} />

      {projects.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-600 dark:border-slate-700 dark:text-slate-300">
          No projects match this category yet.
        </p>
      )}
    </div>
  )
}

export default Projects
