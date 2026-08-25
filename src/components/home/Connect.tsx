import { portfolio } from "../../data/portfolio";

const Connect = () => {
  const { social } = portfolio;

  return (
    <section className="connect" id="connect">
      <div className="section-header">
        <span className="section-index">06</span>
        <span className="section-label">Connect</span>
      </div>

      <div className="connect__content">
        <div className="connect__heading">
          <h2>
            LET'S BUILD
            <br />
            SOMETHING
            <br />
            <span>INTERESTING.</span>
          </h2>
        </div>

        <div className="connect__right">
          <p className="connect__intro">
            I'm interested in meeting builders, exploring startups,
            collaborating on ambitious projects, and working on difficult
            problems across AI systems, LLMs, and security.
          </p>

          <div className="connect__links">
            <a
              href={`mailto:${social.email}`}
              className="connect-link"
            >
              <div>
                <span className="connect-link__label">
                  Email
                </span>

                <strong>{social.email}</strong>
              </div>

              <span className="connect-link__arrow">↗</span>
            </a>

            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              className="connect-link"
            >
              <div>
                <span className="connect-link__label">
                  GitHub
                </span>

                <strong>001parthdev-code</strong>
              </div>

              <span className="connect-link__arrow">↗</span>
            </a>

            <a
              href={social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="connect-link"
            >
              <div>
                <span className="connect-link__label">
                  LinkedIn
                </span>

                <strong>Parth Sharma</strong>
              </div>

              <span className="connect-link__arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Connect;