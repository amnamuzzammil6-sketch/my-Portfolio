import { Link } from "react-router-dom";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="hero-blob hero-blob-a" aria-hidden="true" />
      <span className="hero-blob hero-blob-b" aria-hidden="true" />

      <div className="hero-inner rise">
        <p className="eyebrow">Portfolio</p>

        <h1 id="hero-title" className="hero-title">
          Amna Muzzammil<span className="hero-dot">.</span>
        </h1>

        <p className="hero-roles">IT Student · UX Designer · React Developer</p>

        <p className="hero-lede">
          Designing user-centered interfaces, building React front ends, and
          turning live data into clear dashboards.
        </p>

        <div className="hero-actions">
          <Link to="/#projects" className="button button-solid">
            View work
          </Link>
          <Link to="/#contact" className="button button-ghost">
            Contact me →
          </Link>
        </div>
      </div>

      <button
        type="button"
        className="scroll-cue"
        aria-label="Scroll to the about section"
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        <span />
      </button>
    </section>
  );
}
