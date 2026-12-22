import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/content/portfolio";

export function ContactSection() {
  return (
    <footer className="contact-section" id="contact">
      <div className="wrap contact-wrap">
        <span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span>
        <h2>
          Let’s build
          <br />
          <em>something meaningful.</em>
        </h2>
        <p>
          I’m open to internships, entry-level opportunities, collaborations and
          conversations about software, cloud and AI.
        </p>
        <a className="contact-cta" href={`mailto:${profile.email}`}>
          Get in touch <ArrowUpRight size={18} />
        </a>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="footer-location">
            <MapPin size={14} /> {profile.location}
          </span>
          <div className="social-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
