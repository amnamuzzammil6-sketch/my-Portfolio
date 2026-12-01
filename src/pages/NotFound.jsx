import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page section" style={{ borderTop: 0 }}>
      <h1 className="section-title">This page doesn't exist</h1>
      <p>
        The link may be old or mistyped.{" "}
        <Link to="/" className="text-link">
          Go to the home page
        </Link>
        .
      </p>
    </section>
  );
}
