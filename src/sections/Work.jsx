import { Link } from "react-router-dom";
import ProjectShot from "../components/ProjectShot";
import { projects } from "../data/projects";
import "./Work.css";

function ProjectLinks({ links }) {
  return (
    <p className="project-links">
      {links.caseStudy && (
        <Link to={links.caseStudy} className="text-link">
          Read the case study
        </Link>
      )}
      {links.live && (
        <a href={links.live} target="_blank" rel="noreferrer" className="text-link">
          Visit live site
        </a>
      )}
      {links.prototype && (
        <a href={links.prototype} target="_blank" rel="noreferrer" className="text-link">
          Open prototype
        </a>
      )}
      {links.code && (
        <a href={links.code} target="_blank" rel="noreferrer" className="text-link">
          View code
        </a>
      )}
    </p>
  );
}

export default function Work() {
  return (
    <section id="work" className="section page" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">
        Selected work
      </h2>

      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.slug} className="project">
            <ProjectShot src={project.image} title={project.title} />
            <div className="project-text">
              <h3>{project.title}</h3>
              <p className="project-role">{project.role}</p>
              <p>{project.summary}</p>
              <p className="project-stack">{project.stack.join(", ")}</p>
              <ProjectLinks links={project.links} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
