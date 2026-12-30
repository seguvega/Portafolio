import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
} from "../data/portfolioData";
import ProjectsSection from "./ProjectsSection";
import AboutMe from "./AboutMe";
import ContactSection from "./ContactSection";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 50);
      }
    }
  }, [location.hash]);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero__content">
            <div className="status-pill">
              <span className="status-pill__dot" aria-hidden="true" />
              <span>
                {PROFILE.availability} &middot; {PROFILE.location}
              </span>
            </div>

            <h1 className="hero__title">
              Hi, I&apos;m {PROFILE.name.split(" ")[0]}{" "}
              <span className="hero__title-accent">
                {PROFILE.name.split(" ")[1]}
              </span>
            </h1>

            <p className="hero__role">{PROFILE.subheadline}</p>
            <p className="hero__summary">{PROFILE.summary}</p>

            <div className="hero__actions">
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn btn--primary"
              >
                <i className="fa-solid fa-code-branch" /> View Projects
              </button>

              <a
                href={PROFILE.resumes.software.file}
                download={PROFILE.resumes.software.filename}
                className="btn btn--secondary"
              >
                <i className="fa-solid fa-file-arrow-down" /> Download Resume
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <i className="fa-brands fa-github" /> GitHub
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <i className="fa-brands fa-linkedin" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="metrics-grid">
            {PROFILE.metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <div className="metric-card__value">{metric.value}</div>
                <div className="metric-card__label">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <ProjectsSection />

      {/* TECHNICAL SKILLS */}
      <section id="skills" className="section section--alt">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="section__eyebrow">Technical Stack</p>
              <h2 className="section__title">Skills &amp; Capabilities</h2>
              <p className="section__subtitle">
                Comfortable across the stack—from low-level multithreaded C++
                servers and SQL/NoSQL APIs to React frontends and automated
                testing.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="skill-card">
                <div className="skill-card__head">
                  <span className="skill-card__icon" aria-hidden="true">
                    <i className={group.icon} />
                  </span>
                  <h3 className="skill-card__title">{group.title}</h3>
                </div>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="section__eyebrow">Background</p>
              <h2 className="section__title">Experience &amp; Education</h2>
            </div>
          </div>

          <div className="exp-layout">
            <div className="timeline">
              {EXPERIENCE.map((item) => (
                <article key={`${item.role}-${item.org}`} className="timeline-card">
                  <div className="timeline-card__top">
                    <h3 className="timeline-card__role">{item.role}</h3>
                    <span className="timeline-card__period">{item.period}</span>
                  </div>
                  <p className="timeline-card__org">
                    <strong>{item.org}</strong> &middot; {item.location} &middot;{" "}
                    {item.type}
                  </p>
                  <ul className="timeline-card__bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="edu-stack">
              <div className="edu-card">
                <h3 className="edu-card__heading">Education</h3>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="edu-item">
                    <h4 className="edu-item__degree">{edu.degree}</h4>
                    <p className="edu-item__school">{edu.school}</p>
                    <div className="edu-item__meta">
                      {edu.period} &middot; {edu.detail}
                    </div>
                  </div>
                ))}
              </div>

              <div className="edu-card">
                <h3 className="edu-card__heading">
                  Continuous Training &amp; Courses
                </h3>
                <ul className="cert-list">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.name} className="cert-item">
                      <span className="cert-item__name">
                        {cert.name}{" "}
                        <span style={{ color: "var(--text-subtle)" }}>
                          ({cert.provider})
                        </span>
                      </span>
                      <span className="cert-item__year">{cert.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <AboutMe />

      {/* CONTACT */}
      <ContactSection />
    </>
  );
};

export default Home;
