import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import "./Navbar.css";

const sections = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="page navbar-inner" aria-label="Main">
        <Link to="/" className="navbar-name">
          {profile.name}
        </Link>
        <ul className="navbar-links">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link to={`/#${id}`}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
