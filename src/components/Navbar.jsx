import { useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import "./Navbar.css";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <nav className="page navbar-inner" aria-label="Main">
        <Link to="/" className="navbar-name" onClick={close}>
          {profile.firstName}
          <span className="navbar-dot">.</span>
        </Link>

        <ul id="main-links" className="navbar-links" data-open={open}>
          {links.map(({ id, label }) => (
            <li key={id}>
              <Link to={`/#${id}`} onClick={close}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar-end">
          <Link to="/#contact" className="button button-dark navbar-cta">
            Get in touch
          </Link>
          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={open}
            aria-controls="main-links"
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
    </header>
  );
}
