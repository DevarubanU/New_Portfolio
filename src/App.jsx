import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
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
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skillss from "./components/Skillss";
import Projectss from "./components/Projectss";
import Contact from "./components/Contact";

const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

function App() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
  }, [dark]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Navbar dark={dark} setDark={setDark} />
      <main>
        <Hero dark={dark} setDark={setDark} />
        <About />
        <Skillss />
        <Projectss />
        <Contact />
      </main>
      <footer>© 2026 Devaruban U. Built with React.</footer>
    </>
  );
}

export default App;
