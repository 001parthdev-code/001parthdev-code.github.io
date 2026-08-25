import { portfolio } from "../../data/portfolio";
import HeroSystem from "../visuals/HeroSystem";

const Hero = () => {
  const { identity, social } = portfolio;

  return (
    <section className="hero-v2" id="top">
        <HeroSystem />
      <div className="hero-v2__top">
        <div className="hero-v2__identity">
          <span className="hero-v2__kicker">
            Parth Sharma
          </span>

          <span className="hero-v2__availability">
            <i />
            Building / Learning
          </span>
        </div>

        <span className="hero-v2__system">
          SYSTEM / 2026
        </span>
      </div>

      <div className="hero-v2__main">
        <div className="hero-v2__headline">
          <span className="hero-v2__index">
            00 / IDENTITY
          </span>

          <h1>
            BUILDING
            <br />
            INTELLIGENCE
            <br />
            <span>FROM FIRST</span>
            <br />
            <span>PRINCIPLES.</span>
          </h1>
        </div>

        <div className="hero-v2__aside">
          <div className="hero-v2__disciplines">
            {identity.disciplines.map(
              (discipline, index) => (
                <div
                  className="hero-v2__discipline"
                  key={discipline}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p>{discipline}</p>
                </div>
              ),
            )}
          </div>

          <p className="hero-v2__description">
            {identity.description}
          </p>

          <div className="hero-v2__actions">
            <a
              className="hero-v2__primary"
              href="#work"
            >
              Explore work
              <span>↓</span>
            </a>

            <a
              href={social.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      <div className="hero-v2__footer">
        <span>AI SYSTEMS</span>

        <div className="hero-v2__signal">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <span>LLM ENGINEERING</span>

        <div className="hero-v2__signal">
          <span />
          <span />
          <span />
        </div>

        <span>AI SECURITY</span>

        <span className="hero-v2__scroll">
          SCROLL ↓
        </span>
      </div>
    </section>
  );
};

export default Hero;