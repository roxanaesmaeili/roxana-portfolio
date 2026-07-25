import ThemeToggle from "./ThemeToggle";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
  href="/"
  className="text-xl font-bold tracking-tight text-slate-900 transition-colors hover:text-blue-700 dark:text-white dark:hover:text-blue-400"
>
  Roxana Esmaeili
</Link>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <a
            href="#about"
            className="text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            About
          </a>

          <a
            href="#projects"
            className="text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            Projects
          </a>

          <a
            href="#experience"
            className="text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            Experience
          </a>

          <a
            href="#skills"
            className="text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            Skills
          </a>

          <a
            href="#education"
            className="text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            Education
          </a>

          <a
            href="#contact"
            className="text-slate-700 transition hover:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400"
          >
            Contact
          </a>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}