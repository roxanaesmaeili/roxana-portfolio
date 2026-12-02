import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Network Intrusion Detection",
    subtitle: "Deep Learning Coursework 1 / Cybersecurity",
    description:
      "Compared six architectures, including neural networks and fine-tuned BERT, for detecting malicious network traffic across N-BaIoT, UNSW-NB15 and TON-IoT. Evaluated classification performance and the trade-off between attack recall and false positives.",
    tech: "Python · PyTorch · Hugging Face Transformers · BERT · Scikit-learn",
    github: "https://github.com/roxanaesmaeili/deep-learning-intrusion-detection",
    image: "/images/projects/network-intrusion-detection.png",
  },
  {
    title: "Sports Image Classification",
    subtitle: "Deep Learning / Computer Vision",
    description:
      "Developed and compared deep learning models using transfer learning to classify sports images. Evaluated ResNet18 and EfficientNet based on accuracy, precision, recall and F1-score.",
    tech: "Python · PyTorch · ResNet18 · EfficientNet · Computer Vision",
    github:
      "https://github.com/roxanaesmaeili/image-classification-deep-learning",
    image: "/images/projects/model_accuracy_comparison.png",
  },
  {
    title: "Movie Recommendation System",
    subtitle: "Recommendation Systems / Collaborative Filtering",
    description:
      "Built a movie recommendation system using collaborative filtering techniques to generate personalised recommendations. Explored user-based and item-based similarity approaches using the MovieLens dataset.",
    tech:
      "Python · Pandas · NumPy · Scikit-learn · Collaborative Filtering · MovieLens",
    github:
      "https://github.com/roxanaesmaeili/movie-recommendation-system",
    image: "/images/projects/movie-recommendation-system.png",
  },
  {
    title: "IMDb Sentiment Analysis",
    subtitle: "Natural Language Processing / Classification",
    description:
      "Built an NLP classifier for IMDb movie reviews using TF-IDF and GridSearchCV. Compared Gradient Boosting, Random Forest, LinearSVC and SVC, with cross-validation F1-scores of 0.775 for LinearSVC and 0.778 for SVC.",
    tech: "Python · Scikit-learn · NLP · TF-IDF · GridSearchCV · SVC",
    github:
      "https://github.com/roxanaesmaeili/imdb-sentiment-analysis",
    image: "/images/projects/classification_report.png",
  },
  {
    title: "AI Job Market Analysis",
    subtitle: "Data Analysis / Visualisation",
    description:
      "An exploratory data analysis project examining salaries, roles and trends in the artificial intelligence job market. Identified key insights through data cleaning, visualisation and statistical analysis.",
    tech: "Python · Pandas · NumPy · Matplotlib · Seaborn",
    github: "https://github.com/roxanaesmaeili/AI-job-market-analysis",
    image: "/images/projects/AI-job-market-analysis.png",
  },
  {
    title: "Employee Attrition Prediction",
    subtitle: "Machine Learning / Classification",
    description:
      "A machine learning project comparing classification models to understand and predict employee attrition. Evaluated model performance using accuracy, precision, recall and F1-score to identify the most effective approach.",
    tech: "Python · Scikit-learn · Machine Learning",
    github: "https://github.com/roxanaesmaeili/employee-attrition-prediction",
    image: "/images/projects/employee-attrition.png",
  },
  {
    title: "CarCare Database",
    subtitle: "SQL / Database Design",
    description:
      "A relational database designed for managing vehicle services, bookings, staff, parts and workshop operations.",
    tech: "SQL · Database Design · ERD",
    github: "https://github.com/roxanaesmaeili/vehicle-service-management-database",
    image: "/images/projects/carcare-database.png",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-gradient-to-b from-white via-slate-50 to-white px-6 py-24 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-900 dark:text-blue-400">
          Projects
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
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
