import { portfolio } from "../../data/portfolio";

const Navbar = () => {
  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a
          className="site-nav__brand"
          href="#top"
          aria-label="Parth Sharma home"
        >
          <span>~/</span>
          parth
          <span>.aiml</span>
        </a>

        <nav
          className="site-nav__links"
          aria-label="Primary navigation"
        >
          <a href="#work">
            <span>01</span>
            Work
          </a>

          <a href="#stack">
            <span>02</span>
            Stack
          </a>

          <a href="#about">
            <span>03</span>
            About
          </a>

          <a href="#connect">
            <span>04</span>
            Connect
          </a>
        </nav>

        <a
          className="site-nav__github"
          href={portfolio.social.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
          <span>↗</span>
        </a>
      </div>
    </header>
  );
};

export default Navbar;