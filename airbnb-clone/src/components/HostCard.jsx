import {
  FaGlobeAmericas,
  FaMedal,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";
import { getAvatarColor } from "../utils/hostAvatar";
import { getHostAboutText } from "../utils/listingDisplay";
import "./HostCard.css";

// Host profile card — stats, badges, and about section on listing details
const HostAvatar = ({ host }) => {
  if (host.avatarUrl) {
    return (
      <img
        src={host.avatarUrl}
        alt={`${host.name} profile`}
        className="host-card__avatar-img"
      />
    );
  }

  return (
    <div
      className="host-card__avatar"
      style={{ backgroundColor: getAvatarColor(host.name) }}
      aria-hidden="true"
    >
      {host.initials}
    </div>
  );
};

const HostCard = ({ host, listingRating = 0, location = "" }) => {
  if (!host?.hasProfile) {
    return null;
  }

  const yearsHosting = host.hostingSinceYear
    ? new Date().getFullYear() - host.hostingSinceYear
    : null;

  return (
    <section className="host-card">
      <h2 className="host-card__title">Meet your host</h2>

      <div className="host-card__profile">
        <div className="host-card__header">
          <HostAvatar host={host} />

          <div>
            <h3>{host.name}</h3>
            {host.isSuperhost && (
              <span className="host-card__superhost">Superhost</span>
            )}
            {host.hostingSinceYear && (
              <p className="host-card__joined">
                Hosting since {host.hostingSinceYear}
              </p>
            )}
          </div>
        </div>

        <div className="host-card__metrics">
          <div className="host-card__metric">
            <span className="host-card__metric-value">{host.reviewCount}</span>
            <span className="host-card__metric-label">Reviews</span>
          </div>

          <div className="host-card__metric">
            <span className="host-card__metric-value">
              {listingRating}
              <FaStar className="host-card__metric-star" aria-hidden="true" />
            </span>
            <span className="host-card__metric-label">Rating</span>
          </div>

          <div className="host-card__metric">
            <span className="host-card__metric-value">
              {yearsHosting ?? "—"}
            </span>
            <span className="host-card__metric-label">Years hosting</span>
          </div>
        </div>
      </div>

      <div className="host-card__badges">
        {host.identityVerified && (
          <span>
            <FaShieldAlt className="host-card__badge-icon" aria-hidden="true" />
            Identity verified
          </span>
        )}

        {host.isSuperhost && (
          <span>
            <FaMedal className="host-card__badge-icon" aria-hidden="true" />
            Superhost
          </span>
        )}

        {host.reviewCount > 0 && (
          <span>
            <FaStar className="host-card__badge-icon" aria-hidden="true" />
            {host.reviewCount} reviews
          </span>
        )}
      </div>

      <div className="host-card__stats">
        {host.responseRate != null && (
          <p>
            <strong>Response rate:</strong> {host.responseRate}%
          </p>
        )}

        {host.responseTime && (
          <p>
            <strong>Response time:</strong> {host.responseTime}
          </p>
        )}

        {host.languages.length > 0 && (
          <p>
            <FaGlobeAmericas aria-hidden="true" /> Speaks{" "}
            {host.languages.join(", ")}
          </p>
        )}
      </div>

      <div className="host-card__about">
        <h3>About your host</h3>
        <p>{getHostAboutText(host, location)}</p>
      </div>
    </section>
  );
};

export default HostCard;
