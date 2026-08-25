import { useEffect } from "react";
import SwarDetail from "./SwarDetail";
import ClrsDetail from "./ClrsDetail";

type Project = {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly status: string;
  readonly category: string;
  readonly description: string;
  readonly github: string;
  readonly details: {
    readonly thesis: string;
    readonly overview: string;
  };
};

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetail = ({
  project,
  onClose,
}: ProjectDetailProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [onClose]);

  return (
    <div
      className="project-detail"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <button
        className="project-detail__backdrop"
        onClick={onClose}
        aria-label="Close project"
      />

      <div className="project-detail__panel">
        <div className="project-detail__topbar">
          <div className="project-detail__identifier">
            <span>PROJECT / {project.number}</span>

            <span className="project-detail__status">
              <span />
              {project.status}
            </span>
          </div>

          <button
            className="project-detail__close"
            type="button"
            onClick={onClose}
          >
            Close
            <span>×</span>
          </button>
        </div>

        <div className="project-detail__content">
          <header className="project-detail__hero">
            <span className="project-detail__category">
              {project.category}
            </span>

            <h2 id="project-detail-title">
              {project.name}
            </h2>

            <p>{project.description}</p>
          </header>

          <div className="project-detail__section">
            <span className="project-detail__label">
              01 / Thesis
            </span>

            <p className="project-detail__thesis">
              {project.details.thesis}
            </p>
          </div>

          <div className="project-detail__section">
          <span className="project-detail__label">
          02 / Overview
          </span>

          <p className="project-detail__overview">
          {project.details.overview}
          </p>
          </div>

          {/* Project-specific technical content */}
          {project.id === "swar" && <SwarDetail />}

          {project.id === "clrs-llm" && <ClrsDetail />}

          <div className="project-detail__footer">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              View source
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;