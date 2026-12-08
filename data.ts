import {RiCodeView, RiComputerLine, RiServerFill} from 'react-icons/ri'
import {BsBraces, BsCircleFill} from 'react-icons/bs'
import { IProject, IServices, ISkill } from './type'


export const services:IServices[]=[
    {
        title:"Frontend Development",
        about:"I build responsive, scalable single-page applications with HTML, CSS, and React.",
        Icon:RiComputerLine,
    },
    {
        title:"Backend Development",
        about:"Experienced with SQL Server and .NET Core.",
        Icon:RiServerFill,
    },
    {
        title:"API Development",
        about:"I develop APIs with controllers and minimal APIs using .NET.",
        Icon:BsBraces,
    },
    {
        title:"Competitive Coder",
        about:"I enjoy solving coding challenges on HackerRank and LeetCode.",
        Icon:RiCodeView,
    }
]

export const languages:ISkill[]=[
    {
        name:'.Net Core',
        level:'80%',
        Icon:BsCircleFill
    },
    {
        name:'SQL Server',
        level:'70%',
        Icon:BsCircleFill
    },
    {
        name:'JavaScript',
        level:'70%',
        Icon:BsCircleFill
    },
    {
        name:'React',
        level:'50%',
        Icon:BsCircleFill
    }, 
    {
        name:'Bootstrap',
        level:'80%',
        Icon:BsCircleFill
    }
]

export const tools:ISkill[]=[
    {
        name:'Visual Studio Code',
        level:'90%',
        Icon:BsCircleFill
    },
    {
        name:'Canva',
        level:'70%',
        Icon:BsCircleFill
    },
    {
        name:'Figma',
        level:'50%',
        Icon:BsCircleFill
    },
    {
        name:'Krita',
        level:'75%',
        Icon:BsCircleFill
    },
    {
        name:'Git',
        level:'80%',
        Icon:BsCircleFill
    }
]

export const projects:IProject[]=[
    {
        name:"Survey Web - RiVlersim",
        description:"A survey management application for creating surveys and collecting data, inspired by KapSurvey.",
        image_path:"/images/Rivleresim.png",
        deployed_url:"https://github.com/Kaltrina99/Survey.Web",
        github_url:"https://github.com/Kaltrina99/Survey.Web",
        category:[".Net Core","Challenges"],
        tag:[".Net Core","JavaScript","Sql Server","Bootstrap","AMCharts","MailJet"]
    },
    {
        name:"KapSurvey",
        description:"A web application for creating questionnaires and collecting data.",
        image_path:"/images/KapSurvey.png",
        deployed_url:"https://kapsurvey.com/",
        github_url:"https://kapsurvey.com/",
        category:[".Net Core"],
        tag:[".Net Core","JavaScript","Sql Server","AMCharts","MailJet"]
    },
    {
        name:"Portfolio",
        description:"My own portfolio website",
        image_path:"/images/avatar.gif",
        deployed_url:"https://github.com/Kaltrina99/Portfolio",
        github_url:"https://github.com/Kaltrina99/Portfolio",
        category:["React","Next","Challenges"],
        tag:["React.js","Next.js","TypeScript","Tailwind"]
    },
    {
        name:"Convosio",
        description:"A live-chat platform that helps businesses support website visitors and clients.",
        image_path:"/images/convosio-logo.jpg",
        deployed_url:"https://convosio.com/",
        github_url:"https://convosio.com/",
        category:[".Net Core"],
        tag:[".Net Core","JavaScript","Sql Server",]
    },
    {
        name:"Carpool",
        description:"A carpool version of an app using React Native",
        image_path:"/images/Carpool.png",
        deployed_url:"https://github.com/Kaltrina99/Carpool",
        github_url:"https://github.com/Kaltrina99/Carpool",
        category:["React","Challenges"],
        tag:["React Native"]
    }
]