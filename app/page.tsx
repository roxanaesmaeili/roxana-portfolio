export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight">
            Roxana Esmaeili
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#about" className="transition hover:text-blue-700">
              About
            </a>

            <a href="#projects" className="transition hover:text-blue-700">
              Projects
            </a>

            <a href="#experience" className="transition hover:text-blue-700">
              Experience
            </a>

            <a href="#contact" className="transition hover:text-blue-700">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <section className="flex min-h-screen items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
            Data Science · Artificial Intelligence · Analytics
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
            Roxana Esmaeili
          </h1>

          <h2 className="mt-6 text-xl font-medium text-slate-600 sm:text-2xl">
            Data Science and Artificial Intelligence Student
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            I use data, machine learning and visualisation to solve practical
            problems and communicate meaningful insights.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-full bg-slate-900 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              View my projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-slate-300 px-7 py-3 font-semibold transition hover:border-slate-900"
            >
              Contact me
            </a>
          </div>
        </div>
      </section>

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
    </main>
  );
}