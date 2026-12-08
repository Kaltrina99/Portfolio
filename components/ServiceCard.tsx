import { FunctionComponent } from "react"
import { IServices } from "../type"

const ServiceCard: FunctionComponent<{service:IServices}>=({service:{Icon,about,title},})=>
{
    return(
        <div className="flex items-center p-2 space-x-4">
            <Icon className="w-12 h-12 text-yellowCS"/>
            <div>
                <h4 className="font-bold">{title}</h4>
                <p>{about}</p>
            </div>
        </div>)
}

export default ServiceCard