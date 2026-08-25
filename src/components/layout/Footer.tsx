import { portfolio } from "../../data/portfolio";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__identity">
          <span>PS/</span>
          <p>Parth Sharma</p>
        </div>

        <p className="footer__statement">
          Building to understand.
        </p>

        <div className="footer__links">
          <a
            href={portfolio.social.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href={portfolio.social.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;