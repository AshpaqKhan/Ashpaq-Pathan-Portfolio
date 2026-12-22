import {
  BriefcaseBusiness,
  Cloud,
  GraduationCap,
  Lightbulb,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const milestones = [
  {
    icon: GraduationCap,
    label: "2024 — 2027",
    title: "BCA · Cloud Technology & Information Security",
    text: "Building foundations across computing, networking, databases, cloud and security.",
  },
  {
    icon: Cloud,
    label: "HANDS-ON LEARNING",
    title: "Cloud & infrastructure labs",
    text: "Practised AWS networking foundations and deploying a Linux EC2 instance with supporting network resources.",
  },
  {
    icon: Lightbulb,
    label: "PROJECT BUILDING",
    title: "From ideas to working prototypes",
    text: "Exploring full-stack applications, automation, AI workflows and data-driven dashboards.",
  },
  {
    icon: BriefcaseBusiness,
    label: "CAREER DIRECTION",
    title: "Growing as an engineer",
    text: "Looking for opportunities to contribute, learn from experienced teams and strengthen real-world engineering skills.",
  },
];

export function JourneySection() {
  return (
    <section className="section journey-section" id="journey">
      <div className="wrap">
        <SectionHeading
          eyebrow="THE JOURNEY"
          title="Learning, making, improving."
          detail="A snapshot of my learning path so far — focused on honest progress rather than inflated titles."
        />
        <div className="timeline">
          {milestones.map((item) => {
            const Icon = item.icon;
            return (
              <article className="timeline-item" key={item.title}>
                <div className="timeline-marker">
                  <Icon size={18} />
                </div>
                <div className="timeline-copy">
                  <span className="eyebrow">{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
