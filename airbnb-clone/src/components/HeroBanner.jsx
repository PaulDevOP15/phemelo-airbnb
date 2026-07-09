import { Link } from "react-router-dom";
import "./HeroBanner.css";

import heroImage from "../assets/Banner_Image.png";

const HeroBanner = () => {
  return (
    <section className="hero">

      <img
        src={heroImage}
        alt="Luxury Airbnb"
        className="hero__image"
      />

      <div className="hero__overlay">

        <h1>Find your next stay</h1>

        <p>
          Explore unique places around South Africa.
        </p>

        <Link
          to="/locations"
          className="hero__button"
        >
          Explore Now
        </Link>

      </div>

    </section>
  );
};

export default HeroBanner;