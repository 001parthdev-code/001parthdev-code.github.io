import { portfolio } from "../../data/portfolio";

const TechStack = () => {
  return (
    <section className="tech-stack" id="stack">
      <div className="section-header">
        <span className="section-index">04</span>
        <span className="section-label">
          Tech Stack
        </span>
      </div>

      <div className="tech-stack__intro">
        <h2>
          TOOLS I USE
          <br />
          <span>TO BUILD.</span>
        </h2>

        <p>
          Technologies I'm currently working with,
          learning, or actively exploring.
        </p>
      </div>

      <div className="stack-groups">
        {portfolio.stack.map((group, groupIndex) => (
          <div
            className="stack-group"
            key={group.category}
          >
            <div className="stack-group__header">
              <span>
                {String(groupIndex + 1).padStart(2, "0")}
              </span>

              <h3>{group.category}</h3>
            </div>

            <div className="stack-group__items">
              {group.items.map((item) => (
                <div
                  className="stack-item"
                  key={item.name}
                >
                  <span className="stack-item__name">
                    {item.name}
                  </span>

                  <span
                    className={`stack-item__status stack-item__status--${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;