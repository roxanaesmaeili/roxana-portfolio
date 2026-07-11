import ProjectCard from "@/components/ProjectCard";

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
      className="block overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <Image
        src={image}
        alt={title}
        width={500}
        height={300}
        className="w-full border-b border-slate-200"
      />

      <div className="p-6">
        <h3 className="text-xl font-bold">{title}</h3>

        <p className="mt-2 text-sm text-slate-500">{subtitle}</p>

        <p className="mt-3 leading-7 text-slate-600">{description}</p>

        <p className="mt-4 text-sm font-medium text-blue-700">{tech}</p>

        <p className="mt-6 font-semibold text-slate-900">GitHub →</p>
      </div>
    </a>
  );
}