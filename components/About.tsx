export default function About() {
  return (
    <section
      id="about"
      className="border-t border-slate-200 bg-slate-50 px-6 py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
            About me
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Combining technical skills with practical experience
          </h2>
        </div>

        <div className="space-y-5 text-lg leading-8 text-slate-600">
          <p>
            I am a Data Science and Artificial Intelligence student at the
            University of Portsmouth, with experience in data analysis,
            automation and technology support.
          </p>

          <p>
            I enjoy turning complex data into clear insights and building
            practical solutions using Python, SQL, machine learning and data
            visualisation.
          </p>

          <p>
            Alongside my studies, I work at KnowNow Information, where I have
            gained experience applying data and AI tools in a professional
            environment.
          </p>
        </div>
      </div>
    </section>
  );
}