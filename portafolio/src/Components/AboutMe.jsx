import { PROFILE } from "../data/portfolioData";

const AboutMe = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="section__eyebrow">About Me</p>
            <h2 className="section__title">Engineer Built on Ownership</h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="portrait-frame">
            <img
              src={PROFILE.portrait}
              alt={`Portrait of ${PROFILE.name}`}
              loading="lazy"
            />
          </div>

          <div className="about-content">
            <h3 className="about-content__name">{PROFILE.fullName}</h3>
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="resume-actions">
              <a
                href={PROFILE.resumes.software.file}
                download={PROFILE.resumes.software.filename}
                className="btn btn--primary"
              >
                <i className="fa-solid fa-file-pdf" />{" "}
                {PROFILE.resumes.software.label}
              </a>
              <a
                href={PROFILE.resumes.gamedev.file}
                download={PROFILE.resumes.gamedev.filename}
                className="btn btn--secondary"
              >
                <i className="fa-solid fa-gamepad" />{" "}
                {PROFILE.resumes.gamedev.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
