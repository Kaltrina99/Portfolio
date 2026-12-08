import { FunctionComponent } from "react"
import { Category } from "../type"

type ProjectCategory = Category | "All"

export const NavItem : FunctionComponent<{
  value: ProjectCategory
  handlerFilterCategory: (category: ProjectCategory) => void
  active: ProjectCategory
}>
= ({value,handlerFilterCategory,active}) => {
    const className = `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline ${
      active === value
        ? "bg-indigo-600 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    }`
  return (
    <button type="button" className={className} aria-pressed={active === value} onClick={() => handlerFilterCategory(value)}>
      {value}
    </button>
  )
}


const ProjectNavbar : FunctionComponent<{handlerFilterCategory:(category: ProjectCategory) => void,active:ProjectCategory}> = (props) => {
  return (
    <nav aria-label="Filter projects" className="flex flex-wrap gap-2">
        <NavItem {...props} value="All"/>
        <NavItem {...props} value=".NET Core"/>
        <NavItem {...props} value="React"/>
        <NavItem {...props} value="Next"/>
        <NavItem {...props} value="Challenges"/>
    </nav>
  )
}

export default ProjectNavbar