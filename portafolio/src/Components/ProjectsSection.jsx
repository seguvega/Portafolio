import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";
import ProjectCard from "./ProjectCard";

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.categories.includes(activeCategory)
        );

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="section__eyebrow">Selected Work</p>
            <h2 className="section__title">Featured Engineering Projects</h2>
            <p className="section__subtitle">
              Production software, multithreaded C++ servers, full-stack web
              applications, and a cross-platform multiplayer game shipped on
              Steam and Google Play.
            </p>
          </div>

          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill${
                  activeCategory === category ? " is-active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
