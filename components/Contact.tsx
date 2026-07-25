export default function Contact() {
  return (
    <section
  id="contact"
  className="bg-slate-100 py-24 text-center text-slate-900 transition-colors dark:bg-slate-900 dark:text-white"
>
      <div className="mx-auto max-w-3xl px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-900 dark:text-blue-400">
          CONTACT
        </p>

        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Let's build something together
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          I'm currently seeking graduate opportunities in Data Science,
          Artificial Intelligence and Machine Learning. If you'd like to
          discuss opportunities, projects or collaborations, I'd love to hear
          from you.
        </p>

        <div className="mt-10 flex flex-col items-center gap-5">
          <a
            href="mailto:roxana.esmaeili@gmail.com"
            className="text-xl font-semibold text-blue-900 transition hover:text-blue-600 dark:text-blue-400 dark:hover:text-white"
          >
            roxana.esmaeili@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/roxana-esmaeili-4b54a6214"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            LinkedIn →
          </a>

          <a
            href="https://github.com/roxanaesmaeili"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            GitHub →
          </a>
        </div>

        <div className="mt-16 border-t border-slate-300 pt-8 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-500">
            © 2026 Roxana Esmaeili. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}