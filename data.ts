import {RiCodeView, RiComputerLine, RiServerFill} from 'react-icons/ri'
import {BsBraces} from 'react-icons/bs'
import { IGithubRepository, IProject, IServices } from './type'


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

export const technicalSkills = [
    'C#',
    'React',
    'SQL',
    'ASP.NET Core',
    'API design',
    'Microservices architecture',
    'SharePoint',
    '.NET 6',
    'Blazor',
    'JavaScript',
]

export const certifications = [
    'JavaScript (Intermediate)',
    'SQL (Advanced)',
    'Responsive Web Design',
    'Fundamentals of Digital Marketing',
    'JavaScript Algorithms and Data Structures',
]

export const languages = [
    { name: 'Albanian', level: 'First language' },
    { name: 'English', level: 'C1 · Advanced' },
]

export const experiences = [
    {
        role: 'Software Developer',
        company: 'Swiss GRC',
        period: 'Sep 2023 – Present',
        highlights: [
            'Contributes to the GRCToolbox as a full-stack developer using React and .NET.',
            'Works with SharePoint as part of the product stack.',
        ],
    },
    {
        role: 'Software Developer',
        company: 'Freelance',
        period: 'Nov 2021 – Present',
        highlights: [
            'Delivers client projects based on their requirements, primarily with .NET and React.',
            'Works across different technologies and application stacks.',
        ],
    },
    {
        role: 'Software Developer',
        company: 'AlbiSoft GmbH',
        period: 'Apr 2023 – Sep 2023',
        highlights: [
            'Improved the performance, maintainability, and user experience of an existing .NET 6 and Blazor application.',
            'Led the foundation of a new platform and guided the transition from Windows Forms to a web application.',
        ],
    },
    {
        role: 'Software Engineer',
        company: 'Kosovo Electricity Distribution Company (KEDS)',
        period: 'Apr 2021 – Mar 2023',
        highlights: [
            'Contributed to Windows Forms applications and modern web applications built with .NET 6.',
            'Worked across the development stack and strengthened SQL skills.',
        ],
    },
    {
        role: '.NET Developer',
        company: 'International Advisory, Products and Systems (i-APS)',
        period: 'Mar 2021 – Dec 2021',
        highlights: [
            'Contributed to the initial release of a .NET survey application for data collection in developing countries.',
            'Managed a team of three developers, defined the backlog, and planned sprints in an Agile workflow.',
        ],
    },
    {
        role: 'C# Developer',
        company: 'The Social Plus',
        period: 'Sep 2020 – Apr 2021',
        highlights: [
            'Developed a real-time chat and ticketing system with ASP.NET Core 5 and React.',
            'Built backend services and frontend components for communication and issue tracking.',
        ],
    },
    {
        role: 'Full-Stack Developer',
        company: 'APPDEC | Application Development Center',
        period: 'Apr 2020 – Sep 2020',
        highlights: [
            'Contributed to ShitjaOnline, an e-commerce platform built with ASP.NET Core 3.',
            'Helped develop and optimize core features for the online shopping experience.',
        ],
    },
]

export const projects:IProject[]=[
    {
        name:"Survey Web - RiVlersim",
        description:"A survey management application for creating surveys and collecting data, inspired by KapSurvey.",
        image_path:"/images/Rivleresim.png",
        deployed_url:"https://github.com/Kaltrina99/Survey.Web",
        github_url:"https://github.com/Kaltrina99/Survey.Web",
        category:[".NET Core","Challenges"],
        tag:[".NET Core","JavaScript","SQL Server","Bootstrap","AMCharts","MailJet"]
    },
    {
        name:"KapSurvey",
        description:"A web application for creating questionnaires and collecting data.",
        image_path:"/images/KapSurvey.png",
        deployed_url:"https://kapsurvey.com/",
        category:[".NET Core"],
        tag:[".NET Core","JavaScript","SQL Server","AMCharts","MailJet"]
    },
    {
        name:"Portfolio",
        description:"My portfolio website.",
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
        category:[".NET Core"],
        tag:[".NET Core","JavaScript","SQL Server"]
    },
    {
        name:"Carpool",
        description:"A carpooling app built with React Native.",
        image_path:"/images/Carpool.png",
        deployed_url:"https://github.com/Kaltrina99/Carpool",
        github_url:"https://github.com/Kaltrina99/Carpool",
        category:["React","Challenges"],
        tag:["React Native"]
    }
]

export const githubRepositories: IGithubRepository[] = [
    { name: 'A2PMessage', url: 'https://github.com/Kaltrina99/A2PMessage' },
    { name: 'Atelier', url: 'https://github.com/Kaltrina99/Atelier' },
    { name: 'Barber.Co', url: 'https://github.com/Kaltrina99/Barber.Co' },
    { name: 'Barista.OS', url: 'https://github.com/Kaltrina99/Barista.OS' },
    { name: 'BasicProject', description: 'BasicProject using repository pattern', url: 'https://github.com/Kaltrina99/BasicProject' },
    { name: 'BillingProject', url: 'https://github.com/Kaltrina99/BillingProject' },
    { name: 'Carpool', description: 'React Native', url: 'https://github.com/Kaltrina99/Carpool' },
    { name: 'GraphPoint', url: 'https://github.com/Kaltrina99/GraphPoint' },
    { name: 'Hospital', url: 'https://github.com/Kaltrina99/Hospital' },
    { name: 'Interview-Coach', description: 'Interview Coach Helper', url: 'https://github.com/Kaltrina99/Interview-Coach' },
    { name: 'Inventory', description: 'Inventory app', url: 'https://github.com/Kaltrina99/Inventory' },
    { name: 'king-app', url: 'https://github.com/Kaltrina99/king-app' },
    { name: 'LegalOffice', url: 'https://github.com/Kaltrina99/LegalOffice' },
    { name: 'meme_generator', url: 'https://github.com/Kaltrina99/meme_generator' },
    { name: 'Notes', url: 'https://github.com/Kaltrina99/Notes' },
    { name: 'Portfolio', description: 'Portfolio project', url: 'https://github.com/Kaltrina99/Portfolio' },
    { name: 'ProjectBase', url: 'https://github.com/Kaltrina99/ProjectBase' },
    { name: 'quizzical-trivia-master', url: 'https://github.com/Kaltrina99/quizzical-trivia-master' },
    { name: 'SalesforceAPI', url: 'https://github.com/Kaltrina99/SalesforceAPI' },
    { name: 'Survey.Web', url: 'https://github.com/Kaltrina99/Survey.Web' },
    { name: 'test-new2', url: 'https://github.com/Kaltrina99/test-new2' },
    { name: 'Tick', url: 'https://github.com/Kaltrina99/Tick' },
    { name: 'TicketAPI', description: 'TicketAPI using CQRS pattern', url: 'https://github.com/Kaltrina99/TicketAPI' },
]