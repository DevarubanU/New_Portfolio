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

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-box reveal">
        <Award className="contact-icon" />
        <p className="eyebrow">GET IN TOUCH</p>
        <h2 className="section-title">
          Let’s build something <span>great.</span>
        </h2>
        <p>
          Have an opportunity or a project idea? I would love to hear from you.
        </p>
        <a className="primary-button" href="mailto:udevaruban@gmail.com">
          Send me an email <Mail size={18} />
        </a>
      </div>
    </section>
  );
}
export default Contact;