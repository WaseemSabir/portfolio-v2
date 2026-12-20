import {
  ArrowUpRight,
  ChevronDown,
  ClipboardList,
  GraduationCap,
  LockKeyhole,
  Speech,
} from "lucide-react";
import projects from "@/content/projects.json";

const icons: Record<string, typeof Speech> = {
  "Talkio Now": Speech,
  Kept: ClipboardList,
  SafeHerit: LockKeyhole,
  "Manage My Dojo": GraduationCap,
};

export default function Projects() {
  return (
    <section id="projects">
      <h2>Selected projects</h2>
      <div className="projects">
        {projects.featured.map(({ title, description, context, link, period }) => {
          const Icon = icons[title] ?? ArrowUpRight;
          return (
            <a key={title} href={link} target="_blank" rel="noopener noreferrer">
              <div className="project-meta">
                <Icon />
                <span>{period}</span>
              </div>
              <h3>
                {title} <ArrowUpRight />
              </h3>
              <p>{description}</p>
              <span>{context}</span>
            </a>
          );
        })}
      </div>
      <details className="more-projects">
        <summary>
          More projects
          <span>{projects.more.length}</span>
          <ChevronDown aria-hidden="true" />
        </summary>
        {projects.more.map(({ title, description, link }) => (
          <a className="row" key={title} href={link} target="_blank" rel="noopener noreferrer">
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </details>
    </section>
  );
}
