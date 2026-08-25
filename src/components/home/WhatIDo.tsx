import { portfolio } from "../../data/portfolio";

const WhatIDo = () => {
  return (
    <section className="what-i-do" id="what-i-do">
      <div className="section-header">
        <span className="section-index">02</span>
        <span className="section-label">What I Do</span>
      </div>

      <div className="disciplines">
        {portfolio.capabilities.map((item) => (
          <article className="discipline" key={item.number}>
            <span className="discipline__number">
              {item.number}
            </span>

            <h3 className="discipline__title">
              {item.title}
            </h3>

            <p className="discipline__description">
              {item.description}
            </p>

            <span className="discipline__arrow">
              ↗
            </span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhatIDo;
