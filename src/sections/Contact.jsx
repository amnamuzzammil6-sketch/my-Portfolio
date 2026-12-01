import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";
import "./Contact.css";

// Messages are saved to a Google Form's responses sheet.
const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScxggsRf0dxF8CmARx2URIsZrjNyUdrRYcMpaRYxh4ZJJGoog/formResponse";
const FIELDS = {
  name: "entry.435400630",
  email: "entry.1925474386",
  message: "entry.201201959",
};

const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const send = async (event) => {
    event.preventDefault();
    setStatus("sending");

    const body = new FormData();
    Object.entries(FIELDS).forEach(([key, field]) => body.append(field, form[key]));

    try {
      await fetch(FORM_URL, { method: "POST", mode: "no-cors", body });
      setForm(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section section-band contact" aria-labelledby="contact-title">
      <div className="page contact-inner">
        <span className="eyebrow">Contact</span>
        <h2 id="contact-title" className="section-title">
          Let's build something thoughtful.
        </h2>
        <p className="contact-lede">
          Have a project, a question or an idea to share? Send me a message.
        </p>

        <div className="contact-buttons">
          <a href={`mailto:${profile.email}`} className="button button-solid">
            Email me
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="button button-ghost">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="button button-ghost">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </div>
        <p className="contact-email">{profile.email}</p>

        <form className="card contact-form" onSubmit={send}>
          <label>
            Name
            <input name="name" value={form.name} onChange={update} autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} value={form.message} onChange={update} required />
          </label>

          <button type="submit" className="button button-solid" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          <p className="form-status" role="status">
            {status === "sent" && "Message sent. I'll reply by email."}
            {status === "error" &&
              "Your message didn't send. Check your connection and try again, or email me instead."}
          </p>
        </form>
      </div>
    </section>
  );
}
