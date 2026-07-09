import { NavLink, Outlet } from "react-router-dom";
import {
  FaTachometerAlt,
  FaHome,
  FaPlus,
  FaCalendarAlt,
  FaUser,
} from "react-icons/fa";
import "./HostLayout.css";

// Host dashboard shell — sidebar navigation and nested route outlet
const HostLayout = () => {
  return (
    <div className="host-layout">
      <aside className="host-layout__sidebar">
        <h2 className="host-layout__brand">Host Dashboard</h2>

        <nav className="host-layout__nav" aria-label="Host dashboard navigation">
          <NavLink to="/host" end className="host-layout__link">
            <FaTachometerAlt />
            Dashboard
          </NavLink>

          <NavLink to="/host/listings" className="host-layout__link">
            <FaHome />
            My Listings
          </NavLink>

          <NavLink to="/host/create" className="host-layout__link">
            <FaPlus />
            Create Listing
          </NavLink>

          <NavLink to="/host/bookings" className="host-layout__link">
            <FaCalendarAlt />
            Bookings
          </NavLink>

          <NavLink to="/host/profile" className="host-layout__link">
            <FaUser />
            Profile
          </NavLink>
        </nav>
      </aside>

      <main className="host-layout__content">
        <Outlet />
      </main>
    </div>
  );
};

export default HostLayout;
