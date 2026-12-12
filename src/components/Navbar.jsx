import { useState } from "react";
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


function Navbar({ dark, setDark }) {

  const [open, setOpen] = useState(false);
  const navItems = ["Home", "About", "Skills", "Projects", "Contact"];
  function theme() {
    setDark(!dark);
  }

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        Devaruban's Portfolio
      </a>
      <button
        className="icon-button menu-button"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={`nav-links ${open ? "open" : ""}`}>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setOpen(false)}
          >
            {item}
          </a>
        ))}
        <button
          className="icon-button theme-button"
          aria-label="Toggle color theme"
          onClick={() => theme()}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
