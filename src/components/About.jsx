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


function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-heading reveal">
        <p className="eyebrow">ABOUT ME</p>
        <h2 className="section-title">
          Turning ideas into <span>digital experiences.</span>
        </h2>
      </div>
      <div className="about-content reveal">
        <div className="about-text">
          <p>
            I am a Software Developer aspirant from Chennai with a Mechanical
            Engineering background and a strong interest in frontend
            development.
          </p>
          <p>
            I enjoy solving real-world problems, learning new technologies, and
            creating scalable applications using React, JavaScript, Python, SQL,
            Node.js, and REST APIs.
          </p>
          <div className="info-row">
            <span>
              <MapPin size={16} /> Chennai, Tamil Nadu
            </span>
            <span>
              <GraduationCap size={16} /> B.E. Mechanical Engineering
            </span>
          </div>
        </div>
        <div className="stats">
          <div>
            <strong>8.4</strong>
            <small>CGPA</small>
          </div>
          <div>
            <strong>2+</strong>
            <small>Projects</small>
          </div>
          <div>
            <strong>1</strong>
            <small>Published paper</small>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;