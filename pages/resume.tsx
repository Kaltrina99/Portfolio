import { certifications, experiences, languages, technicalSkills } from '../data'
import SkillTag from '../components/SkillTag'

const Resume = () => (
  <div className="space-y-12 py-8 sm:py-10">
    <header className="reveal max-w-2xl border-b border-slate-200 pb-8 dark:border-slate-800">
      <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Experience & background</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">My work, over time.</h1>
      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
        I’ve worked in product teams and client projects, including a move from Windows Forms to web applications.
      </p>
    </header>

    <section aria-labelledby="experience-heading" className="reveal reveal-delay-1">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Career</p>
          <h2 id="experience-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Professional experience</h2>
        </div>
        <span className="hidden text-sm text-slate-500 dark:text-slate-400 sm:inline-flex">
          {experiences.length} roles · React · .NET · SQL
        </span>
      </div>
      <ol className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {experiences.map(({ role, company, period, highlights }, index) => (
          <li key={`${company}-${role}`} className="reveal-row grid gap-2 py-5 sm:grid-cols-[minmax(150px,0.7fr)_2fr] sm:gap-8" style={{ animationDelay: `${Math.min(index * 50, 250)}ms` }}>
            <p className="text-sm text-slate-500 dark:text-slate-400">{period}</p>
            <div>
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{role}</h3>
                <p className="mt-1 text-sm font-medium text-indigo-700 dark:text-indigo-300">{company}</p>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <div className="grid gap-8 lg:grid-cols-2">
      <section aria-labelledby="education-heading" className="border-t border-slate-200 pt-5 dark:border-slate-800">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Education</p>
        <h2 id="education-heading" className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Bachelor of Science</h2>
        <p className="mt-1 font-medium text-slate-700 dark:text-slate-200">Computer Software Engineering</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Kolegji Riinvest (Riinvest College), Kosovo · 2020</p>
      </section>

      <section aria-labelledby="languages-heading" className="border-t border-slate-200 pt-5 dark:border-slate-800">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Communication</p>
        <h2 id="languages-heading" className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Languages</h2>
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
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Technical toolkit</p>
      <h2 id="skills-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Skills</h2>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technical skills">
        {technicalSkills.map((skill) => <li key={skill}><SkillTag name={skill} /></li>)}
      </ul>
    </section>

    <section aria-labelledby="certifications-heading">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Learning</p>
      <h2 id="certifications-heading" className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Certifications</h2>
      <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
        {certifications.map((certification) => (
          <li key={certification} className="border-t border-slate-200 py-3 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-200">
            {certification}
          </li>
        ))}
      </ul>
    </section>
  </div>
)

export default Resume
