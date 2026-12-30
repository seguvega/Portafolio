import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="not-found">
      <div className="container">
        <p className="section__eyebrow">404 Error</p>
        <h1>Page Not Found</h1>
        <p>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/" className="btn btn--primary">
          <i className="fa-solid fa-arrow-left" /> Back to Portfolio
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
