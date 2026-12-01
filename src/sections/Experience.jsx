import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/profile";
import "./Sections.css";

export default function Experience() {
  return (
    <section id="experience" className="section section-band" aria-labelledby="experience-title">
      <div className="page">
        <SectionHeading eyebrow="Experience" title="Where I've contributed." id="experience-title" />

        <div className="card-grid card-grid-3">
          {experience.map((job) => (
            <article key={job.title + job.company} className="card">
              <span className="tag">{job.tag}</span>
              <h3>{job.title}</h3>
              <p className="card-sub">
                {job.project && `${job.project} · `}
                {job.company}
              </p>
              <p className="card-date">
                {job.period}
                {job.type && ` · ${job.type}`}
              </p>
              {job.points.length > 0 && (
                <ul className="bullets">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {job.skills.length > 0 && (
                <ul className="chips card-chips">
                  {job.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
