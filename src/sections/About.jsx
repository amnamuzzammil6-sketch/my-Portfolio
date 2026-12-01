import SectionHeading from "../components/SectionHeading";
import "./Sections.css";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="page">
        <SectionHeading eyebrow="About" title="A little about me." id="about-title" />

        <div className="about-grid">
          <div className="about-text">
            <p>
              I came to tech from pre-medical studies. Today I'm an IT student
              at the University of the Punjab, building products where design
              and code meet.
            </p>
            <p>
              I work in Figma and in React, from user research and wireframes to
              working front ends. That means I can sit in a design review and a
              code review and follow both conversations.
            </p>
          </div>

          <div className="about-cards">
            <div className="card fact">
              <span className="fact-label">Studying</span>
              <strong>Business &amp; Information Technology</strong>
              <span>IBIT, University of the Punjab</span>
            </div>
            <div className="card fact">
              <span className="fact-label">Certified</span>
              <strong>Google UX Design Professional Certificate</strong>
              <span>Completed December 2025</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
