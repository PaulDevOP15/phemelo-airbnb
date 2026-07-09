import "./InspirationSection.css";
import inspirationLocations from "../data/inspirationLocations";
import LocationCard from "./LocationCard";

const InspirationSection = () => {
  return (
    <section className="inspiration-section">
      <h2>Inspiration for your next trip</h2>

      <div className="inspiration-grid">
        {inspirationLocations.map((location) => (
          <LocationCard
            key={location.id}
            image={location.image}
            city={location.city}
            type={location.type}
            distance={location.distance}
          />
        ))}
      </div>
    </section>
  );
};

export default InspirationSection;
