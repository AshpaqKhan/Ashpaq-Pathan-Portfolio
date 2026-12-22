import { Cloud, Code2, Database, Terminal } from "lucide-react";
import { skills } from "@/content/portfolio";
import { SectionHeading } from "@/components/shared/section-heading";

const icons = [Cloud, Code2, Database, Terminal];
export function SkillsSection() {
  return (
    <section className="section skills-section" id="skills">
      <div className="wrap">
        <SectionHeading
          eyebrow="MY TOOLKIT"
          title="Curious by nature. Practical by habit."
          detail="Technologies I have studied, used in coursework, labs or projects, and continue to develop."
        />
        <div className="skill-grid">
          {skills.map((group, index) => {
            const Icon = icons[index];
            return (
              <article className="skill-card" key={group.group}>
                <div className="skill-icon">
                  <Icon size={22} />
                </div>
                <h3>{group.group}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
        <p className="fine-print">
          Skill labels describe areas of exposure and practice, not professional
          certification or expert-level proficiency.
        </p>
      </div>
    </section>
  );
}
