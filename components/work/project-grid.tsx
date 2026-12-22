import { ArrowUpRight, Code2, Layers3 } from "lucide-react";
import { projects } from "@/content/portfolio";
import { SectionHeading } from "@/components/shared/section-heading";

export function ProjectGrid() {
  return (
    <section className="section work-section" id="work">
      <div className="wrap">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Things I’ve been building."
          detail="A selection of software, cloud and AI work. Public repositories and live demos are linked; private and early-stage work is labelled clearly."
        />
        <div className="project-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card ${project.featured ? "project-featured" : ""}`}
              key={project.name}
            >
              <div className="project-card-top">
                <span className="project-index">0{index + 1}</span>
                <span className="project-category">{project.category}</span>
                <span className="project-icon">
                  <Code2 size={19} />
                </span>
              </div>
              <div className="project-art" aria-hidden="true">
                <div className="art-window">
                  <div className="art-window-bar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="art-code">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
                <div className="art-orbit">
                  <Layers3 size={34} />
                </div>
              </div>
              <div className="project-copy">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  {project.href ? (
                    <a
                      className="project-open-link"
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.linkLabel}: ${project.name}`}
                    >
                      {project.linkLabel} <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <span className="project-link-note">{project.linkLabel}</span>
                  )}
                </div>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-status">
                  <span />
                  {project.status}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
