import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="section__eyebrow">Get In Touch</p>
            <h2 className="section__title">Let&apos;s Build Something Reliable</h2>
            <p className="section__subtitle">
              Looking for a Junior Software Engineer, Full-Stack Developer, SRE, or
              C++ Game Programmer in Toronto or remote? Reach out directly.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-channel">
              <div className="contact-channel__left">
                <span className="contact-channel__icon">
                  <i className="fa-solid fa-envelope" />
                </span>
                <div>
                  <div className="contact-channel__label">Email</div>
                  <div className="contact-channel__value">{PROFILE.email}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn--secondary btn--sm"
              >
                <i
                  className={
                    copied ? "fa-solid fa-check" : "fa-regular fa-copy"
                  }
                />{" "}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel__left">
                <span className="contact-channel__icon">
                  <i className="fa-brands fa-linkedin-in" />
                </span>
                <div>
                  <div className="contact-channel__label">LinkedIn</div>
                  <div className="contact-channel__value">
                    linkedin.com/in/seguvega
                  </div>
                </div>
              </div>
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel__left">
                <span className="contact-channel__icon">
                  <i className="fa-brands fa-github" />
                </span>
                <div>
                  <div className="contact-channel__label">GitHub</div>
                  <div className="contact-channel__value">
                    github.com/seguvega
                  </div>
                </div>
              </div>
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>

            <div className="contact-channel">
              <div className="contact-channel__left">
                <span className="contact-channel__icon">
                  <i className="fa-solid fa-location-dot" />
                </span>
                <div>
                  <div className="contact-channel__label">Location</div>
                  <div className="contact-channel__value">
                    {PROFILE.location} (Remote &amp; Hybrid Ready)
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form__row">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Role inquiry / Technical collaboration"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about the team, role, or project..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn--primary">
              <i className="fa-solid fa-paper-plane" /> Open Email Draft
            </button>

            {submitted && (
              <div className="form-feedback" role="status">
                Your email client should open with your message pre-filled. You
                can also email{" "}
                <strong>{PROFILE.email}</strong> directly anytime.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
