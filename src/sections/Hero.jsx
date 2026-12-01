import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero page" aria-labelledby="hero-title">
      <p className="hero-intro">
        {profile.name}, {profile.role} in {profile.location.split(",")[0]}
      </p>

      <div className="spec">
        <h1 id="hero-title" className="hero-title">
          I design interfaces, then build them in React.
        </h1>
        <span className="spec-frame" aria-hidden="true">
          <i className="handle tl" />
          <i className="handle tr" />
          <i className="handle bl" />
          <i className="handle br" />
        </span>
        <span className="spec-tag" aria-hidden="true">
          H1, Bricolage Grotesque Bold
        </span>
      </div>

      <div className="spec-gap" aria-hidden="true">
        <span>40</span>
      </div>

      <p className="hero-lede">
        I start with the people who will use the product: research, user flows
        and wireframes in Figma. Then I turn those designs into fast, accessible
        front ends. Previously a junior software engineer at COMMTEL.
      </p>

      <div className="hero-actions">
        <Link to="/#work" className="button button-solid">
          See my work
        </Link>
        <a href={`mailto:${profile.email}`} className="button button-ghost">
          Email me
        </a>
      </div>
    </section>
  );
}
