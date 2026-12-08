import { FunctionComponent } from "react"
import Link from 'next/link'
import { useRouter } from "next/router"

const NavItem: FunctionComponent<{
    activeItem: string
    name: string
    route: string
 }>=({activeItem,name,route})=>{
    return (
        <Link href={route} aria-current={activeItem === name ? "page" : undefined} className={activeItem === name ? "text-yellowCS" : "hover:text-yellowCS"}>
            {name}
        </Link>
    )
    }

const Navbar = () => {
const {pathname} = useRouter()
const activeItem = pathname === "/" ? "About" : pathname === "/projects" ? "Projects" : pathname === "/resume" ? "Resume" : ""
    
    return (
        <nav aria-label="Main navigation" className="flex justify-between px-5 py-3 my-3">
            <span className="text-lg font-bold border-b-4 border-purple-600 tex-xl">{activeItem}</span>
            <div className="flex space-x-5 text-lg">
              <NavItem activeItem={activeItem}
              name='About' route="/"/>
              <NavItem activeItem={activeItem}
              name='Projects' route="/projects"/>
              <NavItem activeItem={activeItem}
              name='Resume' route="/resume"/>

            </div>

        </nav>
    )
}

export default Navbar