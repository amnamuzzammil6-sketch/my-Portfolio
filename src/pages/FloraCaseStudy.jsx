import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import "./CaseStudy.css";

const flora = projects.find((project) => project.slug === "flora");

function Figure({ src, alt, caption }) {
  return (
    <figure className="cs-figure">
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function FloraCaseStudy() {
  return (
    <article className="case-study page">
      <Link to="/#projects" className="cs-back text-link">
        ← Back to all projects
      </Link>

      <header className="cs-header">
        <h1>Flora: a floral subscription app for busy creatives</h1>
        <dl className="cs-meta">
          <div>
            <dt>My role</dt>
            <dd>UX research, wireframing, UI design, prototyping</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>Figma</dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>Capstone project, Google UX Design Certificate</dd>
          </div>
        </dl>
      </header>

      <Figure src="/assets/flora/hifi-home.png" alt="Flora app home screen, final design" />

      <section className="cs-section">
        <h2>The problem</h2>
        <p>
          Studio owners and other creatives want flowers that suit their space,
          but most delivery apps are built for one-off gifts. Browsing is
          generic, and re-ordering a style you liked takes too many steps.
        </p>
      </section>

      <section className="cs-section">
        <h2>Research</h2>
        <p>
          I built a persona, Sophia, to represent the core user: someone who
          cares a lot about how things look but has very little time.
        </p>
        <Figure src="/assets/flora/persona.png" alt="Persona card for Sophia" />
        <ul className="cs-findings">
          <li>
            <strong>Pain point:</strong> she's put off by options that look cheap
            or generic.
          </li>
          <li>
            <strong>Goal:</strong> re-order a favourite arrangement in under two
            minutes.
          </li>
        </ul>
      </section>

      <section className="cs-section">
        <h2>Wireframes</h2>
        <p>
          I worked out layout and hierarchy in greyscale first. Because the
          audience shops visually, images take priority over text on every
          screen.
        </p>
        <div className="cs-pair">
          <Figure src="/assets/flora/wireframe-home.png" alt="Wireframe of the home screen" caption="Home screen" />
          <Figure
            src="/assets/flora/wireframe-details.png"
            alt="Wireframe of the product details screen"
            caption="Product details"
          />
        </div>
      </section>

      <section className="cs-section">
        <h2>Visual design</h2>
        <p>
          The final UI pairs golden yellow (#FFD700) for warmth and energy with
          charcoal (#121212) for a premium, high-contrast feel.
        </p>
        <div className="cs-pair">
          <Figure src="/assets/flora/hifi-home.png" alt="Final home screen" caption="Home screen" />
          <Figure src="/assets/flora/hifi-details.png" alt="Final product details screen" caption="Product details" />
        </div>
      </section>

      <section className="cs-section cs-end">
        <h2>Try the prototype</h2>
        <p>The full clickable prototype is in Figma.</p>
        <a href={flora.links.prototype} target="_blank" rel="noreferrer" className="button button-solid">
          Open prototype in Figma
        </a>
      </section>
    </article>
  );
}
