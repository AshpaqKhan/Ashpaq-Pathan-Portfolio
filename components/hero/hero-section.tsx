import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { navigation, profile } from "@/content/portfolio";
import { EngineerScene } from "@/components/illustrations/engineer-scene";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero-sky" aria-hidden="true">
        <div className="sun-glow" />
        <div className="cloud cloud-a" />
        <div className="cloud cloud-b" />
        <div className="cloud cloud-c" />
        <div className="sky-grain" />
      </div>
      <header className="site-header wrap">
        <Link href="#top" className="brand-mark" aria-label="Ashpaq home">
          <span>A.</span>
          <i />
        </Link>
        <nav aria-label="Main navigation">
          {navigation
            .filter(({ href }) => href !== "#contact")
            .map(({ label, href }) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
        </nav>
        <a href="#contact" className="nav-contact">
          Let’s talk <ArrowUpRight size={15} />
        </a>
      </header>
      <div className="hero-content wrap">
        <div className="hero-copy">
          <div className="availability">
            <span /> OPEN TO INTERNSHIPS & OPPORTUNITIES
          </div>
          <p className="hero-kicker">HELLO, I’M</p>
          <h1>
            {profile.name.split(" ").slice(0, 2).join(" ")}
            <br />
            <span>{profile.name.split(" ").slice(2).join(" ")}</span>
          </h1>
          <p className="hero-role">
            Full-Stack Developer <i>·</i> Cloud Enthusiast <i>·</i> AI Builder
          </p>
          <p className="hero-description">
            I build digital experiences and explore the infrastructure that
            powers them — from application code to cloud deployments.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a
              className="secondary-button"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} /> GitHub
            </a>
          </div>
          <div className="hero-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn
            </a>
            <span>BASED IN INDIA · IST</span>
          </div>
        </div>
        <EngineerScene />
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}
