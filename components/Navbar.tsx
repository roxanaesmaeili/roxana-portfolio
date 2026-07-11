export default function Navbar() {
  return (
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
  );
}