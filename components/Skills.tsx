const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "TypeScript"],
  },
  {
    title: "Data & Analytics",
    skills: [
      "Pandas",
      "NumPy",
      "Power BI",
      "Data Visualisation",
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-learn",
      "Model Evaluation",
      "Feature Engineering",
    ],
  },
  {
    title: "Databases",
    skills: [
      "SQL",
      "Database Design",
      "ERD Design",
      "Normalisation",
      "Complex SQL Queries",
    ],
  },
  {
    title: "Tools & Web",
    skills: [
      "Git",
      "GitHub",
      "Next.js",
      "React",
      "Tailwind CSS",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-white px-6 py-24 transition-colors dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-900 dark:text-blue-400">
          Skills
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Technical Skills
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-700 dark:bg-slate-800"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900 transition hover:bg-blue-900 hover:text-white dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-500 dark:hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}