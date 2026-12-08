import { FunctionComponent, useEffect, useRef, useState } from 'react'
import { AiFillGithub, AiFillProject } from 'react-icons/ai'
import { MdClose } from 'react-icons/md'
import Image from 'next/image'
import { IProject } from '../type'

const ProjectCard: FunctionComponent<{ project: IProject }> = ({ project }) => {
  const { name, image_path, deployed_url, description, github_url, tag } = project
  const [showDetail, setShowDetail] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!showDetail) return

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowDetail(false)
      if (event.key === 'Tab' && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault()
          lastElement?.focus()
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault()
          firstElement?.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [showDetail])

  return (
    <>
      <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/20">
        <button
          ref={triggerRef}
          type="button"
          className="block w-full overflow-hidden bg-slate-100 text-left focus-visible:outline dark:bg-slate-800"
          aria-label={`View details for ${name}`}
          aria-haspopup="dialog"
          onClick={() => setShowDetail(true)}
        >
          <Image
            src={image_path}
            alt=""
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            height={192}
            width={384}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        </button>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${name} technologies`}>
            {tag.slice(0, 4).map((technology) => (
              <li key={technology} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </article>

      {showDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowDetail(false)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${name}`}
            ref={dialogRef}
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900 md:grid-cols-2"
          >
            <div className="bg-slate-100 dark:bg-slate-800">
              <Image
                src={image_path}
                alt=""
                className="h-64 w-full object-cover md:h-full"
                height={600}
                width={800}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">Selected project</p>
              <h2 id={`project-title-${name}`} className="mt-2 pr-10 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">{name}</h2>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${name} technologies`}>
                {tag.map((technology) => (
                  <li key={technology} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                {github_url && (
                  <a href={github_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline dark:border-slate-700 dark:text-slate-200 dark:hover:text-indigo-300">
                    <AiFillGithub aria-hidden="true" /> Source code
                  </a>
                )}
                {deployed_url !== github_url && (
                  <a href={deployed_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline">
                    <AiFillProject aria-hidden="true" /> Visit project
                  </a>
                )}
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setShowDetail(false)}
              aria-label={`Close ${name} details`}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-600 shadow-sm hover:text-slate-950 focus-visible:outline dark:bg-slate-800 dark:text-slate-200 dark:hover:text-white"
            >
              <MdClose size={22} aria-hidden="true" />
            </button>
          </section>
        </div>
      )}
    </>
  )
}

export default ProjectCard
