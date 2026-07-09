import "./ExperienceCard.css";

const ExperienceCard = ({ image, title, description, buttonText }) => {
  return (
    <article className="experience-card">
      <img src={image} alt={title} />

      <div className="experience-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <button>{buttonText}</button>
      </div>
    </article>
  );
};

export default ExperienceCard;
