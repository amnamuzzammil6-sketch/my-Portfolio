import { useState } from "react";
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
    <section id="contact" className="section page" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div>
          <h2 id="contact-title" className="section-title">
            Get in touch
          </h2>
          <p className="contact-lede">
            Hiring for a front-end or UX engineering role, or have a project in
            mind? Send me a message, or email me directly at{" "}
            <a href={`mailto:${profile.email}`} className="text-link">
              {profile.email}
            </a>
            .
          </p>
        </div>

        <form className="contact-form" onSubmit={send}>
          <label>
            Name
            <input name="name" value={form.name} onChange={update} autoComplete="name" required />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              autoComplete="email"
              required
            />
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
