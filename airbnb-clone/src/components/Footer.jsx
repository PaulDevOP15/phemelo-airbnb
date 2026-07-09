import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <h2>Airbnb</h2>

          <p>
            Find unique places to stay, discover unforgettable experiences, and
            explore destinations around the world.
          </p>
        </div>

        <section>
          <h3>Support</h3>

          <p>Help Centre</p>
          <p>Safety Information</p>
          <p>Cancellation Options</p>
          <p>Contact Us</p>
        </section>

        <section>
          <h3>Community</h3>

          <p>Diversity & Belonging</p>
          <p>Accessibility</p>
          <p>Invite Friends</p>
          <p>Gift Cards</p>
        </section>

        <section>
          <h3>Hosting</h3>

          <p>Host Your Home</p>
          <p>Host an Experience</p>
          <p>Responsible Hosting</p>
          <p>Resource Centre</p>
        </section>

        <section>
          <h3>About</h3>

          <p>Newsroom</p>
          <p>Careers</p>
          <p>Investors</p>
          <p>Terms & Privacy</p>
        </section>
      </div>

      <hr />

      <div className="footer__bottom">
        <p>© 2026 Airbnb Clone. All rights reserved.</p>

        <div className="footer__extras">
          <select className="language-select">
            <option>English (ZA)</option>
            <option>Afrikaans</option>
            <option>Spanish</option>
            <option>Italian</option>
          </select>

          <span>USD ($)</span>

          <div className="social-icons">
            <FaFacebookF />

            <FaInstagram />

            <FaXTwitter />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
