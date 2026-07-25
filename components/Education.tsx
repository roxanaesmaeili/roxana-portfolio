export default function Education() {
  return (
    <section
      id="education"
      className="bg-slate-50 px-6 py-24 transition-colors dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-900 dark:text-blue-400">
          Education
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Academic background
        </h2>

        <article className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-700 dark:bg-slate-800">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                BSc Data Science and Artificial Intelligence
              </h3>

              <p className="mt-1 font-medium text-blue-900 dark:text-blue-400">
                University of Portsmouth
              </p>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              2024 – 2027
            </p>
          </div>

          <p className="mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
            Studying data analysis, machine learning, artificial
            intelligence, databases, software engineering and statistical
            methods.
          </p>

          <p className="mt-4 font-semibold text-slate-800 dark:text-slate-100">
            🎓 Expected First Class Honours
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
              Machine Learning: 90%
            </span>

            <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
              Finance & Investment Analysis: 87%
            </span>

            <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
              Expected Graduation: 2027
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}