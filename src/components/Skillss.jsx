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

function Skillss() {
  const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Responsive Design",
      "REST api's"
    ],
  },
  {
    icon: Server,
    title: "Backend Development",
    items: ["Node.js", "Express.js", "REST APIs", "Python","Django"],
  },
  {
    icon: Database,
    title: "Database & Tools",
    items: ["Oracle SQL","MongoDB", "SQL", "Git", "GitHub", "VS Code"],
  },
  {
    icon: Database,
    title: "Data Science",
    items: ["NumPy","Pandas", "MatPlotLib", "SeaBorn", "PowerBI", "AI/ML"],
  },
];
  return (
    <section id="skills" className="section">
      <div className="section-heading reveal">
        <p className="eyebrow">MY TOOLKIT</p>
        <h2 className="section-title">
          Skills I work <span>with.</span>
        </h2>
      </div>
      <div className="skill-grid">
        {skills.map(({ icon: Icon, title, items }) => (
          <article className="skill-card reveal" key={title}>
            <Icon className="skill-icon" />
            <h3>{title}</h3>
            <div className="skill-list">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Skillss;