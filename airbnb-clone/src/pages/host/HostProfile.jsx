import "../Admin.css";

// Host profile — displays account details from local storage
const HostProfile = () => {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  if (!user) {
    return null;
  }

  return (
    <section className="admin">
      <h1>Profile</h1>
      <p className="admin__subtitle">Your host account details.</p>

      <div className="admin-card">
        <div className="admin-card__content">
          <div className="admin-card__top">
            <h3>
              {user.firstName} {user.lastName}
            </h3>
          </div>

          <p className="location">Email: {user.email}</p>
          <p className="location">Role: {user.role}</p>
        </div>
      </div>
    </section>
  );
};

export default HostProfile;
