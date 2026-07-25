const experiences = [
  {
    role: "Digital Services & AI Assistant",
    company: "KnowNow Information Ltd",
    period: "April 2025 – Present",
    description:
      "Supporting data analysis, AI tools, reporting, documentation and digital content in a professional business environment.",
  },
  {
    role: "Student Summer Placement",
    company: "University of Portsmouth",
    period: "June 2025 – September 2025",
    description:
      "Supported university IT services through device upgrades, software installation, troubleshooting and technical assistance.",
  },
  {
    role: "Data Analyst Intern",
    company: "UpTrail",
    period: "June 2025 – July 2025",
    description:
      "Completed data cleaning, exploratory analysis and reporting using a real-world dataset during a remote internship.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-50 px-6 py-24 transition-colors dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-900 dark:text-blue-400">
          Experience
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Professional experience
        </h2>

        <div className="relative mt-12 space-y-8 border-l-2 border-indigo-200 pl-8 dark:border-blue-900">
          {experiences.map((experience) => (
            <article
              key={`${experience.role}-${experience.company}`}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="absolute -left-[42px] top-8 h-4 w-4 rounded-full bg-blue-900 dark:bg-blue-400" />

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {experience.role}
                  </h3>

                  <p className="mt-1 font-medium text-blue-900 dark:text-blue-400">
                    {experience.company}
                  </p>
                </div>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {experience.period}
                </p>
              </div>

              <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
                {experience.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}