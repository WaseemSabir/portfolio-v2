import { ArrowUpRight, BatteryCharging, GraduationCap, LockKeyhole, Speech } from "lucide-react";
import projects from "@/content/projects.json";

const icons: Record<string, typeof Speech> = {
  "Talkio Now": Speech,
  SafeHerit: LockKeyhole,
  "Manage My Dojo": GraduationCap,
  BatteryPermissionHelper: BatteryCharging,
};

export default function Projects() {
  return (
    <section id="projects">
      <h2>Selected projects</h2>
      <div className="projects">
        {projects.map(({ title, description, context, link, period }) => {
          const Icon = icons[title] ?? ArrowUpRight;
          return (
            <a key={title} href={link}>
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
    </section>
  );
}
