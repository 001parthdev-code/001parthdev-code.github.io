const About = () => {
  return (
    <section className="about" id="about">
      <div className="section-header">
        <span className="section-index">05</span>
        <span className="section-label">About</span>
      </div>

      <div className="about__content">
        <h2>
          BUILD.
          <br />
          UNDERSTAND.
          <br />
          <span>REBUILD.</span>
        </h2>

        <div className="about__copy">
          <p>
            I'm Parth Sharma, a sophomore working toward becoming
            an AI and LLM engineer, with a growing focus on AI
            security.
          </p>

          <p>
            I learn primarily by building. Instead of treating
            models and frameworks as black boxes, I try to
            understand the systems underneath them and implement
            important pieces myself.
          </p>

          <p>
            Right now, that means building SWAR, developing
            CLRS-LLM from scratch, learning agent architectures,
            and strengthening my networking and security
            foundations.
          </p>

          <p className="about__direction">
            I'm also interested in startups and collaborating
            with builders working on difficult problems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;