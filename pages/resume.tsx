import Bar from "../components/Bar"
import { languages,tools } from "../data"
import {motion} from 'framer-motion'
import {fadeInUp} from '../animations'
const resume = () => {
  return (  
    <div className="px-6 py-2">
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <h2 className="my-3 text-2xl font-bold">Education</h2>
            <div className="">
              <h3 className="my-2 text-xl font-bold">BSc Software Engineering</h3>
              <p className="font-semibold">Riinvest College (2017-2021)</p>
              <p className="my-3">I graduated in Software Engineering 
              <br/>from Riinvest College</p>
            </div>
          </motion.div>
       
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <h2 className="my-3 text-2xl font-bold">Experience</h2>
            <div className="my-2">
              <h3 className="my-2 text-xl font-bold">Software Engineer</h3>
              <p className="font-semibold">Kosovo Electricity Distribution Company - KEDS (04/2021 - 02/2023)</p>
              <hr className="my-3" />
              <h3 className="my-2 text-xl font-bold">.NET Developer</h3>
              <p className="font-semibold">International Advisory, Products and Systems - i-APS (03/2021 - 12/2021)</p>
              <hr className="my-3" />
              <h3 className="my-2 text-xl font-bold">C# Developer</h3>
              <p className="font-semibold">The Social Plus - TSP (09/2020 - 03/2021)</p>
              <hr className="my-3" />
              <h3 className="my-2 text-xl font-bold">Full Stack Developer - Internship</h3>
              <p className="font-semibold">Application Development Center - APPDEC (04/2020 - 09/2020)</p>
            </div>
          </motion.div>
       
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="my-3 text-2xl font-bold">Languages & Frameworks</h2>
            <div className="my-2 lg:px-4">
              {
              languages.map(Language=><Bar data={Language} key={Language.name}/>)
              }
            </div>
          </div>
          <div>
            <h2 className="my-3 text-2xl font-bold">Tools & Software</h2>
            <div className="my-2 lg:px-4">
              {
              tools.map(Tools=><Bar data={Tools} key={Tools.name}/>)
              }
            </div>
          </div>
        </div>
    </div>
  )
}

export default resume