import { FunctionComponent } from 'react'

const SkillTag: FunctionComponent<{ name: string }> = ({ name }) => {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
      {name}
    </span>
  )
}

export default SkillTag