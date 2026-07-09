import "./LocationCard.css";

const LocationCard = ({ image, city, type, distance }) => {
  return (
    <article className="location-card">
      <img src={image} alt={city} />

      <div className="location-info">
        <h3>{city}</h3>

        <p>{type}</p>

        <span>{distance}</span>
      </div>
    </article>
  );
};

export default LocationCard;
