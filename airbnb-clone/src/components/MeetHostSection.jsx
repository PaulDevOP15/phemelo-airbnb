import { getAvatarColor } from "../utils/hostAvatar";
import "./MeetHostSection.css";

// Meet your host section — biography and contact at the bottom of listing details
const MeetHostAvatar = ({ host }) => {
  if (host.avatarUrl) {
    return (
      <img
        src={host.avatarUrl}
        alt={`${host.name} profile`}
        className="meet-host__avatar-img"
      />
    );
  }

  return (
    <div
      className="meet-host__avatar"
      style={{ backgroundColor: getAvatarColor(host.name) }}
      aria-hidden="true"
    >
      {host.initials || host.firstName?.charAt(0) || "?"}
    </div>
  );
};

const MeetHostSection = ({ host, onContactHost }) => {
  if (!host) {
    return null;
  }

  return (
    <section className="meet-host">
      <h2 className="meet-host__title">Meet your host</h2>

      <div className="meet-host__card">
        <MeetHostAvatar host={host} />

        <div className="meet-host__content">
          {host.hostingSinceYear && (
            <p className="meet-host__intro">
              {host.firstName} has been hosting since {host.hostingSinceYear}.
            </p>
          )}

          {host.bio && (
            <p className="meet-host__bio">
              {host.firstName} {host.bio}
            </p>
          )}

          {host.languages.length > 0 && (
            <div className="meet-host__languages">
              <h3>Languages</h3>
              <p>{host.languages.join(" • ")}</p>
            </div>
          )}

          <button
            type="button"
            className="meet-host__contact-btn"
            onClick={onContactHost}
          >
            Contact Host
          </button>
        </div>
      </div>
    </section>
  );
};

export default MeetHostSection;
