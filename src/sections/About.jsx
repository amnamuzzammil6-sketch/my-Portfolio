import { certifications, education, experience, tools } from "../data/profile";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section page" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">
        About
      </h2>

      <div className="about-grid">
        <div className="about-bio">
          <p>
            I came to tech from pre-medical studies, and I still approach
            interfaces the way I learned to approach problems there: understand
            the person first, then fix what's getting in their way.
          </p>
          <p>
            Today I'm studying Business & Information Technology at the
            University of the Punjab and building products where design and code
            meet. I'm comfortable in Figma and in a React codebase, and I like
            being the person who can talk to both designers and developers.
          </p>
          <p>
            I'm looking for junior front-end or UX engineering roles where good
            interfaces matter.
          </p>
        </div>

        <dl className="about-facts">
          <div>
            <dt>Experience</dt>
            {experience.map((job) => (
              <dd key={job.company}>
                <strong>{job.title}</strong>, {job.company}
                {job.period && <span className="fact-meta">{job.period}</span>}
              </dd>
            ))}
          </div>

          <div>
            <dt>Education</dt>
            {education.map((item) => (
              <dd key={item.degree}>
                <strong>{item.degree}</strong>
                <span className="fact-meta">
                  {item.school}, {item.period}. {item.note}
                </span>
              </dd>
            ))}
          </div>

          <div>
            <dt>Certifications</dt>
            {certifications.map((cert) => (
              <dd key={cert.title}>
                {cert.link ? (
                  <a href={cert.link} target="_blank" rel="noreferrer" className="text-link">
                    {cert.title}
                  </a>
                ) : (
                  <strong>{cert.title}</strong>
                )}
                <span className="fact-meta">{cert.issuer}</span>
              </dd>
            ))}
          </div>

          <div>
            <dt>Tools and skills</dt>
            <dd>{tools.join(", ")}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
