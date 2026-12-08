import { FunctionComponent, MouseEvent, useEffect, useRef, useState } from 'react'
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
  const openDetails = (event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget
    setShowDetail(true)
  }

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
      <article className={`project-row reveal-row grid gap-4 py-5 ${image_path ? 'sm:grid-cols-[7rem_minmax(0,1fr)_auto]' : 'sm:grid-cols-[minmax(0,1fr)_auto]'} sm:items-center sm:gap-6`}>
        {image_path && (
          <button
            ref={triggerRef}
            type="button"
            className="block w-full overflow-hidden bg-slate-100 text-left focus-visible:outline dark:bg-slate-800"
            aria-label={`View details for ${name}`}
            aria-haspopup="dialog"
            onClick={openDetails}
          >
            <Image
              src={image_path}
              alt=""
              className="h-32 w-full object-cover sm:h-28"
              height={112}
              width={112}
              sizes="(max-width: 640px) 100vw, 112px"
            />
          </button>
        )}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{name}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
          <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400" aria-label={`${name} technologies`}>
            {tag.join(' · ')}
          </p>
        </div>
        <button
          type="button"
          onClick={openDetails}
          aria-haspopup="dialog"
          className="justify-self-start text-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:decoration-indigo-700 dark:hover:text-indigo-200 sm:justify-self-end"
        >
          Details
        </button>
      </article>

      {showDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-2 sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowDetail(false)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${name}`}
            ref={dialogRef}
            className={`project-dialog relative grid max-h-[90vh] w-full max-w-4xl overflow-auto border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 ${image_path ? 'md:grid-cols-2' : 'md:grid-cols-1'}`}
          >
            {image_path && (
              <div className="bg-slate-100 dark:bg-slate-800">
                <Image
                  src={image_path}
                  alt=""
                  className="h-40 w-full object-cover sm:h-64 md:h-full"
                  height={600}
                  width={800}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            )}
            <div className="p-4 sm:p-8">
              <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Project details</p>
              <h2 id={`project-title-${name}`} className="mt-2 pr-10 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{name}</h2>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1" aria-label={`${name} technologies`}>
                {tag.map((technology) => (
                  <li key={technology} className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                {github_url && (
                  <a href={github_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-indigo-700 focus-visible:outline dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-indigo-300">
                    <AiFillGithub aria-hidden="true" /> Source code
                  </a>
                )}
                {deployed_url && deployed_url !== github_url && (
                  <a href={deployed_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 focus-visible:outline dark:text-indigo-300 dark:decoration-indigo-700 dark:hover:text-indigo-200">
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
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center bg-white text-slate-600 hover:text-slate-900 focus-visible:outline dark:bg-slate-800 dark:text-slate-200 dark:hover:text-white"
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
