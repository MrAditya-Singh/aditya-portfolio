"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import CollaborateButton from "./CollaborateButton";
import Reveal from "./Reveal";
import Wave from "./Wave";

type ContactDetail = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const contactDetails: ContactDetail[] = [
  {
    label: "Email",
    value: "mradityasinghofficial1@gmail.com",
    href: "mailto:mradityasinghofficial1@gmail.com",
    external: false,
  },
  {
    label: "Phone",
    value: "+91 7080135660",
    href: "tel:+917080135660",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mradityasingh",
    href: "https://www.linkedin.com/in/mradityasingh/",
    external: true,
  },
  {
    label: "Codolio",
    value: "codolio.com/profile/Mr.Aditya",
    href: "https://codolio.com/profile/Mr.Aditya",
    external: true,
  },
  { label: "Google Scholar", value: "Coming soon" },
  { label: "Twitter", value: "Coming soon" },
];

export default function Contact() {
  const [status, setStatus] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("first") ?? ""} ${f.get("last") ?? ""}`.trim();
    const body = `${f.get("message") ?? ""}\n\n${f.get("email") ?? ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Portfolio message from ${name}`
    )}&body=${encodeURIComponent(body)}`;
    setStatus("Opening your mail app…");
  };

  return (
    <div className="alt">
      <Wave />
      <section id="contact">
        <div className="ct">
          <Reveal>
            <div className="contact-details">
              <p className="contact-eyebrow">Contact details</p>
              <div className="contact-links">
                {contactDetails.map((contact, index) => {
                  const content = (
                    <>
                      <span className="contact-link-index" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <span className="contact-link-copy">
                        <span className="contact-link-label">{contact.label}</span>
                        <span className="contact-link-value">{contact.value}</span>
                      </span>
                      <span className="contact-link-arrow" aria-hidden="true">
                        {contact.href ? "↗" : ""}
                      </span>
                    </>
                  );

                  return contact.href ? (
                    <a
                      className="contact-link"
                      href={contact.href}
                      key={contact.label}
                      rel={contact.external ? "noopener noreferrer" : undefined}
                      target={contact.external ? "_blank" : undefined}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="contact-link contact-link-disabled" key={contact.label}>
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {site.email ? (
            <Reveal>
              <form onSubmit={submit}>
                <h4>Tell me about your idea.</h4>
                <div className="r2">
                  <label>
                    First name
                    <input name="first" required />
                  </label>
                  <label>
                    Last name
                    <input name="last" />
                  </label>
                </div>
                <label>
                  Email
                  <input name="email" type="email" required />
                </label>
                <label>
                  Message
                  <textarea name="message" rows={4} required />
                </label>
                <button className="btn" type="submit" style={{ justifySelf: "start" }}>
                  Send message →
                </button>
                <p className="mono" role="status">
                  {status}
                </p>
              </form>
            </Reveal>
          ) : (
            <Reveal>
              <div className="gh-card">
                <h4>Let&apos;s connect on GitHub.</h4>
                <p>Browse my work and get in touch through my profile.</p>
                <CollaborateButton />
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}
