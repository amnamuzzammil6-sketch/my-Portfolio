import SectionHeading from "../components/SectionHeading";
import { education } from "../data/profile";
import "./Sections.css";

export default function Education() {
  return (
    <section id="education" className="section section-band" aria-labelledby="education-title">
      <div className="page">
        <SectionHeading eyebrow="Education" title="Academic journey." id="education-title" />

        <div className="card-grid card-grid-2">
          {education.map((item) => (
            <article key={item.degree} className="card">
              <span className="card-date">{item.period}</span>
              <h3>{item.degree}</h3>
              <p className="card-sub">{item.school}</p>
              <ul className="bullets">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
