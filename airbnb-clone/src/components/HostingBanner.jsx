import "./HostingBanner.css";
import hostingBanner from "../assets/hosting-banner.jpg";

const HostingBanner = () => {
  return (
    <section className="hosting-banner">
      <img
        src={hostingBanner}
        alt="Hosting"
        className="hosting-banner__image"
      />

      <div className="hosting-overlay">
        <div className="hosting-content">
          <span className="hosting-tag">Become a Host</span>

          <h2>Questions about hosting?</h2>

          <p>
            Turn your extra space into extra income. Host guests from around the
            world and share unique experiences.
          </p>

          <button>Ask a Superhost</button>
        </div>
      </div>
    </section>
  );
};

export default HostingBanner;
