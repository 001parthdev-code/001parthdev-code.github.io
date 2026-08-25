import { useState } from "react";

import { portfolio } from "../../data/portfolio";
import ProjectDetail from "../projects/ProjectDetail";

type Project =
  (typeof portfolio.projects)[number];

const Projects = () => {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  return (
    <>
      <section className="projects" id="work">
        <div className="section-header">
          <span className="section-index">
            03
          </span>

          <span className="section-label">
            Selected Projects
          </span>
        </div>

        <div className="projects__list">
          {portfolio.projects.map((project) => (
            <article
              className="project"
              key={project.id}
            >
              <div className="project__meta">
                <span>{project.number}</span>

                <span className="project__status">
                  <span className="project__status-dot" />
                  {project.status}
                </span>
              </div>

              <div className="project__body">
                <span className="project__category">
                  {project.category}
                </span>

                <h2>{project.name}</h2>

                <p>{project.description}</p>
              </div>

              <div className="project__actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <span>↗</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedProject(project)
                  }
                >
                  Inspect project
                  <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() =>
            setSelectedProject(null)
          }
        />
      )}
    </>
  );
};

export default Projects;