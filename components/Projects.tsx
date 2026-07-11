import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "AI Job Market Analysis",
    subtitle: "December 2025",
    description:
      "An exploratory data analysis project examining salaries, roles and trends in the artificial intelligence job market.",
    tech: "Python · Pandas · Data Visualisation",
    github: "https://github.com/roxanaesmaeili/AI-job-market-analysis",
    image: "/images/projects/AI-job-market-analysis.png",
  },
  {
    title: "Employee Attrition Prediction",
    subtitle: "Machine Learning Coursework",
    description:
      "A machine learning project comparing classification models to understand and predict employee attrition.",
    tech: "Python · Scikit-learn · Machine Learning",
    github: "#",
    image: "/images/projects/employee-attrition.png",
  },
  {
    title: "CarCare Database",
    subtitle: "Database Systems Coursework",
    description:
      "A relational database designed for managing vehicle services, bookings, staff, parts and workshop operations.",
    tech: "SQL · Database Design · ERD",
    github: "#",
    image: "/images/projects/carcare-database.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
          Projects
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Selected work
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
                key={project.title}
                title={project.title}
                subtitle={project.subtitle}
                description={project.description}
                tech={project.tech}
                github={project.github}
                image={project.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}