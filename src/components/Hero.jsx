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
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import MyImage001 from "../assets/MyImage001.png";
import MyImage002 from "../assets/MyImage002.png";


function Hero({ dark }) {
  return (
    <section id="home" className="hero section">
      <div className="hero-copy reveal">
        <p className="eyebrow">HELLO, I AM</p>

        <h1>
          Devaruban <span>U</span>
        </h1>

        <h2>
          Software Developer <span className="dot">•</span> React Developer{" "}
          <span className="dot">•</span> Python Developer
        </h2>

        <p className="hero-text">
          I build responsive, user-friendly web applications with clean code and
          modern technologies.
        </p>

        <div className="actions">
          <a className="primary-button" href="#projects">
            View my work <ArrowUpRight size={18} />
          </a>

          <a
            className="secondary-button"
            href="/New_Portfolio/assets/Devaruban-Resume.pdf"
            download
          >
            <Download size={18} /> Download Resume
          </a>
        </div>

        <div className="socials">
          <a
            href="https://github.com/DevarubanU"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/devaruban-u-bb775b365"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a href="mailto:udevaruban@gmail.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div>
          <img
            src={ dark ? MyImage001 : MyImage002 }
            alt="Devaruban profile"
            style={{ width: "500px" }}
          />
        </div>

        <div className="floating-card">
          <span className="status-dot" /> Available for opportunities
        </div>
      </div>
    </section>
  );
}

export default Hero;