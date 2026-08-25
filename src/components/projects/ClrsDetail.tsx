import { portfolio } from "../../data/portfolio";

const ClrsDetail = () => {
  const project = portfolio.projects.find(
    (project) => project.id === "clrs-llm",
  );

  if (!project || project.id !== "clrs-llm") {
    return null;
  }

  return (
    <div className="project-system">
      <section className="project-system__section">
        <div className="project-system__heading">
          <span>03 / Pipeline</span>
          <h3>From textbook to language model.</h3>
        </div>

        <div className="clrs-pipeline">
          {project.details.pipeline.map(
            (stage, index) => (
              <div
                className="clrs-pipeline__stage"
                key={stage}
              >
                <span className="clrs-pipeline__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <strong>{stage}</strong>

                {index <
                  project.details.pipeline.length -
                    1 && (
                  <span className="clrs-pipeline__arrow">
                    ↓
                  </span>
                )}
              </div>
            ),
          )}
        </div>
      </section>

      <section className="project-system__section">
        <div className="project-system__heading">
          <span>04 / Current Numbers</span>
          <h3>The tokenizer isn't a black box.</h3>
        </div>

        <div className="clrs-metrics">
          {project.details.metrics.map(
            (metric) => (
              <div
                className="clrs-metric"
                key={metric.label}
              >
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="project-system__section">
        <div className="project-system__heading">
          <span>05 / Current Stage</span>
          <h3>Where the build is now.</h3>
        </div>

        <p className="project-system__long-copy">
          {project.details.currentStage}
        </p>
      </section>
    </div>
  );
};

export default ClrsDetail;