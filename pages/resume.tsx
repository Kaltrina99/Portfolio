import { certifications, languages, technicalSkills } from '../data'
import SkillTag from '../components/SkillTag'

const experience = [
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
      'Strengthened SQL skills while working across the development stack.',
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

const Resume = () => (
  <div className="space-y-12 px-5 py-8 sm:px-10 sm:py-10">
    <header className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">Experience & background</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">A career building useful software</h1>
      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
        Full-stack development across product teams, client work, and application modernization.
      </p>
    </header>

    <section aria-labelledby="experience-heading">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Career</p>
          <h2 id="experience-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Professional experience</h2>
        </div>
        <span className="hidden rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 sm:inline-flex">
          React · .NET · SQL
        </span>
      </div>
      <ol className="space-y-4">
        {experience.map(({ role, company, period, highlights }) => (
          <li key={`${company}-${role}`} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/50 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{role}</h3>
                <p className="mt-1 font-medium text-indigo-700 dark:text-indigo-300">{company}</p>
              </div>
              <p className="shrink-0 text-sm text-slate-500 dark:text-slate-400">{period}</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {highlights.map((highlight) => <li key={highlight} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />{highlight}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>

    <div className="grid gap-8 lg:grid-cols-2">
      <section aria-labelledby="education-heading" className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Education</p>
        <h2 id="education-heading" className="mt-2 text-xl font-bold text-slate-950 dark:text-white">Bachelor of Science</h2>
        <p className="mt-1 font-medium text-slate-700 dark:text-slate-200">Computer Software Engineering</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Kolegji Riinvest (Riinvest College), Kosovo · 2020</p>
      </section>

      <section aria-labelledby="languages-heading" className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Communication</p>
        <h2 id="languages-heading" className="mt-2 text-xl font-bold text-slate-950 dark:text-white">Languages</h2>
        <ul className="mt-4 space-y-3">
          {languages.map(({ name, level }) => (
            <li key={name} className="flex items-center justify-between gap-4 text-sm">
              <span className="font-medium text-slate-800 dark:text-slate-100">{name}</span>
              <span className="text-slate-500 dark:text-slate-400">{level}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>

    <section aria-labelledby="skills-heading">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Technical toolkit</p>
      <h2 id="skills-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Skills</h2>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technical skills">
        {technicalSkills.map((skill) => <li key={skill}><SkillTag name={skill} /></li>)}
      </ul>
    </section>

    <section aria-labelledby="certifications-heading">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Learning</p>
      <h2 id="certifications-heading" className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Certifications</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {certifications.map((certification) => (
          <li key={certification} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
            {certification}
          </li>
        ))}
      </ul>
    </section>
  </div>
)

export default Resume
