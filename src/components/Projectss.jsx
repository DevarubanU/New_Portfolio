import {
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Mail,
  Menu,
  Moon,
  Server,
  Sun,
  X,
  ExternalLink,
  GraduationCap,
  Award,
  MapPin,
} from "lucide-react";
function Projectss() {
  const projects = [
  {
    number: "01",
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio built with reusable React components, dark mode, smooth navigation, and modern UI interactions.",
    tags: ["React.js", "JavaScript", "CSS3"],
    link: "https://github.com/DevarubanU",
  },
  {
    number: "02",
    title: "React To-Do Application",
    description:
      "A task management application with add, edit, delete, completion, and dynamic rendering features using React Hooks.",
    tags: ["React.js", "Hooks", "CSS3"],
    link: "https://github.com/DevarubanU",
  },
];
  return (
    <section id="projects" className="section">
      <div className="section-heading reveal">
        <p className="eyebrow">SELECTED WORK</p>
        <h2 className="section-title">
          Projects that show <span>my skills.</span>
        </h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.title}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <ExternalLink size={18} />
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noreferrer">
              View project <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projectss;