import Image from "next/image";

type ProjectCardProps = {
  title: string;
  subtitle: string;
  description: string;
  tech: string;
  github: string;
  image: string;
};

export default function ProjectCard({
  title,
  subtitle,
  description,
  tech,
  github,
  image,
}: ProjectCardProps) {
  return (
    <a
      href={github}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-slate-300 hover:shadow-2xl dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600 dark:hover:shadow-slate-950/50"
    >
      <div className="relative h-64 overflow-hidden rounded-t-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-4 dark:from-slate-800 dark:to-slate-900">
        {image ? <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain transition duration-500 group-hover:scale-105"
        /> : (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-900 dark:text-blue-300">Deep Learning · Cybersecurity</span>
            <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</p>
            <span className="text-sm text-slate-600 dark:text-slate-300">Neural networks & BERT</span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {subtitle}
        </p>

        <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tech.split(" · ").map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
            >
              {item}
            </span>
          ))}
        </div>

        <p className="mt-6 font-semibold text-slate-900 transition group-hover:text-blue-900 dark:text-slate-100 dark:group-hover:text-blue-400">
          GitHub →
        </p>
      </div>
    </a>
  );
}
