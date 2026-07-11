export default function Hero() {
  return (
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
  );
}