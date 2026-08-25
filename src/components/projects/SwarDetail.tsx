import { portfolio } from "../../data/portfolio";

const SwarDetail = () => {
  const project = portfolio.projects.find(
    (project) => project.id === "swar",
  );

  if (!project || project.id !== "swar") {
    return null;
  }

  const architecture = [
    "User",
    "Communication",
    "Understanding",
    "Context + Memory",
    "Reasoning / Decision",
    "Action",
    "Experience",
    "Memory",
  ];

  const foundation = [
    {
      name: "Setup",
      description: "User identity / profile",
    },
    {
      name: "Storage",
      description: "Persistent local data",
    },
    {
      name: "Interaction",
      description: "Initial system interaction",
    },
    {
      name: "Intelligence",
      description:
        "Understanding experiments — tokenization, token IDs, embeddings",
    },
  ];

  return (
    <div className="project-system">
      <section className="project-system__section">
        <div className="project-system__heading">
          <span>03 / Conceptual Loop</span>
          <h3>How SWAR is intended to think.</h3>
        </div>

        <div className="swar-loop">
          {architecture.map((step, index) => (
            <div className="swar-loop__step" key={step}>
              <div className="swar-loop__node">
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <strong>{step}</strong>
              </div>

              {index < architecture.length - 1 && (
                <div className="swar-loop__connector">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="project-system__section">
        <div className="project-system__heading">
          <span>04 / Current Foundation</span>
          <h3>What exists today.</h3>
        </div>

        <div className="foundation-list">
          {foundation.map((item, index) => (
            <div
              className="foundation-item"
              key={item.name}
            >
              <span className="foundation-item__number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="project-system__section">
        <div className="project-system__heading">
          <span>05 / Engineering Principles</span>
          <h3>Constraints before architecture.</h3>
        </div>

        <div className="principles">
          {project.details.principles.map(
            (principle, index) => (
              <div
                className="principle"
                key={principle}
              >
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>{principle}</p>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="project-system__section">
        <div className="project-system__heading">
          <span>06 / Current Focus</span>
          <h3>Functionality before conversation.</h3>
        </div>

        <p className="project-system__long-copy">
          {project.details.focus}
        </p>
      </section>
    </div>
  );
};

export default SwarDetail;