import experience from "@/content/experience.json";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map(({ company, note, roles, location }) => (
        <div className="employer" key={company}>
          <div>
            <h3>{company}</h3>
            {note && <p>{note}</p>}
            <p>{location}</p>
          </div>
          <div>
            {roles.map(({ title, period, highlights }) => (
              <div className="role" key={title}>
                <div className="role-title">
                  <h4>{title}</h4>
                  <span>{period}</span>
                </div>
                <ul>
                  {highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
