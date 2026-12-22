import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { education, profile, certifications } from "@/content/portfolio";
import { SectionHeading } from "@/components/shared/section-heading";

export function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="wrap about-layout">
        <div>
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title="I like understanding how the whole system works."
          />
          <p className="about-lead">{profile.introduction}</p>
          <p className="about-copy">
            My interests sit at the intersection of application development,
            cloud infrastructure and security. I enjoy learning by building,
            documenting what works, and improving projects through testing and
            iteration.
          </p>
          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            Explore my GitHub <ArrowUpRight size={17} />
          </a>
        </div>
        <aside className="about-aside">
          <div className="info-card">
            <div className="info-icon">
              <GraduationCap size={22} />
            </div>
            <span className="eyebrow">EDUCATION</span>
            <h3>{education.degree}</h3>
            <p>{education.specialisation}</p>
            <p>{education.institution}</p>
            <div className="info-meta">
              {education.period} · {education.status}
            </div>
          </div>
          <div className="info-card compact-info">
            <span className="eyebrow">CERTIFICATIONS</span>
            {certifications.map((item) => (
              <p className="cert-line" key={item}>
                ✳ {item}
              </p>
            ))}
          </div>
          <div className="location-line">
            <MapPin size={16} /> {profile.location}
          </div>
        </aside>
      </div>
    </section>
  );
}
