import { PROFILE } from "../data/portfolioData";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__copy">
          &copy; {year} {PROFILE.name} ({PROFILE.brand}) &middot; {PROFILE.location}
        </div>
        <div className="site-footer__links">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.steam} target="_blank" rel="noopener noreferrer">
            Steam
          </a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
