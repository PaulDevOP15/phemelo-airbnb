import experiences from "../data/experiences.js";
import ExperienceCard from "./ExperienceCard";
import "./DiscoverExperiences.css";

const DiscoverExperiences = () => {
  return (
    <section className="discover">
      <div className="section-header">
        <h2>Discover Airbnb Experiences</h2>

        <button className="view-all-btn">Show all experiences →</button>
      </div>

      <div className="discover-grid">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            image={experience.image}
            title={experience.title}
            description={experience.description}
            buttonText={experience.buttonText}
          />
        ))}
      </div>
    </section>
  );
};

export default DiscoverExperiences;
