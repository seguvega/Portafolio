const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <div
        className="project-card__media"
        style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{
              objectFit: project.imageFit || "cover",
              padding: project.imageFit === "contain" ? "16px" : "0",
            }}
          />
        ) : project.codeSnippet ? (
          <div className="code-preview">
            <div className="code-preview__header">
              <span className="code-preview__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>{project.codeSnippet.title}</span>
            </div>
            <pre className="code-preview__body">
              {project.codeSnippet.lines.join("\n")}
            </pre>
          </div>
        ) : null}

        {project.badge && (
          <span className="project-card__badge">{project.badge}</span>
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.category}</span>
          <span>{project.period}</span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__summary">{project.summary}</p>

        <ul className="project-card__highlights">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="tech-chips">
          {project.tech.map((tag) => (
            <span key={tag} className="tech-chip">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-card__links">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn--sm ${
                  link.primary ? "btn--primary" : "btn--secondary"
                }`}
              >
                <i className={link.icon} /> {link.label}
              </a>
            ))
          ) : (
            <span className="project-card__note">
              <i className="fa-solid fa-lock" /> Private enterprise codebase
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
