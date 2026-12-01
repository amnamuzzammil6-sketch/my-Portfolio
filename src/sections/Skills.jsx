import SectionHeading from "../components/SectionHeading";
import { certifications, skillGroups } from "../data/profile";
import "./Sections.css";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="page">
        <SectionHeading eyebrow="Skills and certifications" title="Toolkit." id="skills-title" />

        <div className="card-grid card-grid-2">
          <div className="card">
            {skillGroups.map((group) => (
              <div key={group.title} className="skill-group">
                <h3 className="group-label">{group.title}</h3>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="card">
            <h3 className="group-label">Certifications</h3>
            {certifications.map((cert) => (
              <div key={cert.title} className="cert">
                {cert.link ? (
                  <a href={cert.link} target="_blank" rel="noreferrer" className="cert-title">
                    {cert.title} ↗
                  </a>
                ) : (
                  <strong className="cert-title">{cert.title}</strong>
                )}
                <span>
                  {cert.issuer}
                  {cert.period && ` · ${cert.period}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
