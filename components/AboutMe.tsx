export default function About() {
  return (
    <section
      id="about"
      className="border-t border-slate-200 bg-slate-50 px-6 py-24 transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-900 dark:text-blue-400">
            About me
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Combining technical skills with practical experience
          </h2>
        </div>

        <div className="space-y-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          <p>
            I am a final-year Data Science and Artificial Intelligence student
            at the University of Portsmouth with professional experience in AI,
            data analytics and IT support. I enjoy transforming complex data
            into practical solutions using machine learning, data visualisation
            and software development.
          </p>

          <p>
            Through my degree, professional roles and personal portfolio, I
            have developed practical skills in machine learning, data analysis,
            database systems and software engineering. I enjoy solving
            real-world problems with data and am currently seeking a graduate
            opportunity in Data Science, Data Analytics, Machine Learning or
            Artificial Intelligence.
          </p>
        </div>
      </div>
    </section>
  );
}