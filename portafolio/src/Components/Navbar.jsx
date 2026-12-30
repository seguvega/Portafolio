import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Projects", sectionId: "projects", path: "/projects" },
  { label: "Skills", sectionId: "skills", path: "/skills" },
  { label: "Experience", sectionId: "experience", path: "/experience" },
  { label: "About", sectionId: "about", path: "/about" },
  { label: "Contact", sectionId: "contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (event, item) => {
    setMenuOpen(false);
    if (location.pathname === "/") {
      event.preventDefault();
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    event.preventDefault();
    navigate(`/#${item.sectionId}`);
  };

  return (
    <>
      <header className="site-nav">
        <div className="container site-nav__inner">
          <Link
            to="/"
            className="site-nav__brand"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={PROFILE.logo}
              alt="SeGuVeGa logo"
              className="site-nav__logo"
            />
            <span>{PROFILE.name}</span>
          </Link>

          <nav className="site-nav__links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  onClick={(e) => handleSectionClick(e, item)}
                  className={`site-nav__link${isActive ? " is-active" : ""}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="site-nav__actions">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--sm"
              aria-label="GitHub profile"
            >
              <i className="fa-brands fa-github" /> GitHub
            </a>
            <a
              href={PROFILE.resumes.software.file}
              download={PROFILE.resumes.software.filename}
              className="btn btn--primary btn--sm"
            >
              <i className="fa-solid fa-file-arrow-down" /> Resume
            </a>
          </div>

          <button
            type="button"
            className="site-nav__toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
          </button>
        </div>
      </header>

      <div className={`mobile-drawer${menuOpen ? " is-open" : ""}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.sectionId}
            href={`/#${item.sectionId}`}
            onClick={(e) => handleSectionClick(e, item)}
            className="mobile-drawer__link"
          >
            {item.label}
          </a>
        ))}
        <div className="mobile-drawer__cta">
          <a
            href={PROFILE.resumes.software.file}
            download={PROFILE.resumes.software.filename}
            className="btn btn--primary btn--sm"
            onClick={() => setMenuOpen(false)}
          >
            <i className="fa-solid fa-file-arrow-down" /> Download Resume
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary btn--sm"
            onClick={() => setMenuOpen(false)}
          >
            <i className="fa-brands fa-github" /> GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary btn--sm"
            onClick={() => setMenuOpen(false)}
          >
            <i className="fa-brands fa-linkedin" /> LinkedIn
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
