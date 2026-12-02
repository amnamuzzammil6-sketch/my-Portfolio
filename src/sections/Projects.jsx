import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import ProjectShot from "../components/ProjectShot";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import "./Sections.css";

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-link">
      {children} ↗
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="page">
        <SectionHeading eyebrow="Selected projects" title="Things I've built." id="projects-title" />

        <div className="project-list">
          {projects.map((project) => {
            const { title, tag, role, summary, stack, image, links } = project;
            return (
              <article key={project.slug} className="card project">
                <div className="project-text">
                  <span className="tag">{tag}</span>
                  <h3>{title}</h3>
                  <p className="card-sub">{role}</p>
                  <p className="project-summary">{summary}</p>

                  <ul className="chips">
                    {stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <p className="project-links">
                    {links.caseStudy && (
                      <Link to={links.caseStudy} className="text-link">
                        Read the case study →
                      </Link>
                    )}
                    {links.prototype && <ExternalLink href={links.prototype}>Open prototype</ExternalLink>}
                    {links.live && <ExternalLink href={links.live}>Visit live site</ExternalLink>}
                    {links.code && <ExternalLink href={links.code}>View code</ExternalLink>}
                    {links.sql && <ExternalLink href={links.sql}>View SQL query</ExternalLink>}
                  </p>
                </div>

                <div className="project-media">
                  <ProjectShot src={image} title={title} />
                </div>
              </article>
            );
          })}
        </div>

        <p className="projects-more">
          <ExternalLink href={profile.links.github}>More on GitHub</ExternalLink>
        </p>
      </div>
    </section>
  );
}
