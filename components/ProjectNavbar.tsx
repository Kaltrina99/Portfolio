import { FunctionComponent } from "react"
import { Category } from "../type"

type ProjectCategory = Category | "All"

export const NavItem : FunctionComponent<{
  value: ProjectCategory
  handlerFilterCategory: (category: ProjectCategory) => void
  active: string
}>
= ({value,handlerFilterCategory,active}) => {
    const className = `whitespace-nowrap rounded px-2 py-1 hover:text-purple-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600 ${
      active === value ? "text-purple-600" : ""
    }`
  return (
    <button type="button" className={className} aria-pressed={active === value} onClick={() => handlerFilterCategory(value)}>{value}</button>
  )
}


const ProjectNavbar : FunctionComponent<{handlerFilterCategory:(category: ProjectCategory) => void,active:string}> = (props) => {
  return (
    <nav aria-label="Filter projects" className="flex px-3 py-2 space-x-3 overflow-x-auto">
        <NavItem {...props} value="All"/>
        <NavItem {...props} value=".Net Core"/>
        <NavItem {...props} value="React"/>
        <NavItem {...props} value="Next"/>
        <NavItem {...props} value="Challenges"/>
    </nav>
  )
}

export default ProjectNavbar