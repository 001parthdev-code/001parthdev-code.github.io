import { portfolio } from "../../data/portfolio";

interface CurrentItemProps {
  label: string;
  title: string;
  description: string;
}

const CurrentItem = ({
  label,
  title,
  description,
}: CurrentItemProps) => {
  return (
    <div className="currently__item">
      <span className="currently__label">
        {label}
      </span>

      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

const Currently = () => {
  const { currently } = portfolio;

  return (
    <section className="currently">
      <div className="currently__header">
        <span className="section-index">01</span>
        <span className="section-label">
          Currently
        </span>
      </div>

      <div className="currently__content">
        <div className="currently__intro">
          <h2>
            WHAT I'M
            <br />
            WORKING ON <span>NOW.</span>
          </h2>
        </div>

        <div className="currently__items">
          <CurrentItem
            label="Building"
            {...currently.building}
          />

          <CurrentItem
            label="Learning"
            {...currently.learning}
          />

          <CurrentItem
            label="Exploring"
            {...currently.exploring}
          />
        </div>
      </div>
    </section>
  );
};

export default Currently;