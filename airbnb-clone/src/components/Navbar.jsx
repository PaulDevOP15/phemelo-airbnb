import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import logo from "../assets/airbnb-logo.png";
import SearchBar from "./SearchBar";

import {
  FaUserCircle,
  FaUserShield,
  FaGlobe,
  FaBars,
  FaCalendarAlt,
  FaUser,
  FaHeart,
  FaHome,
  FaSignOutAlt,
} from "react-icons/fa";

import { showSuccess } from "../utils/toast";

import "./Navbar.css";

// Main navigation — logo, search, and role-based menu actions
const Navbar = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const navLinkClass = ({ isActive }) =>
    `profile-dropdown__item${isActive ? " profile-dropdown__item--active" : ""}`;

  const dashboardIconClass = ({ isActive }) =>
    `admin-icon${isActive ? " admin-icon--active" : ""}`;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    showSuccess("Logged out successfully!");

    navigate("/login");
  };

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <header className="navbar">
      <div className="navbar__logo">
        <NavLink to="/">
          <img src={logo} alt="Airbnb" />
        </NavLink>
      </div>

      <div className="navbar__center">
        <div className="navbar__categories">
          <button type="button" className="category category--active" aria-current="page">
            Places to stay
          </button>

          <button type="button" className="category">
            Experiences
          </button>

          <button type="button" className="category">
            Online Experiences
          </button>
        </div>

        <SearchBar />
      </div>

      <div className="navbar__right">
        <button type="button" className="host-btn">
          Become a Host
        </button>

        <button type="button" className="globe-btn" aria-label="Choose language">
          <FaGlobe aria-hidden="true" />
        </button>

        {user?.role === "host" && (
          <NavLink
            to="/host"
            className={dashboardIconClass}
            aria-label="Host dashboard"
            title="Host Dashboard"
          >
            <FaHome aria-hidden="true" />
          </NavLink>
        )}

        {user?.role === "admin" && (
          <NavLink
            to="/admin"
            className={dashboardIconClass}
            aria-label="Admin dashboard"
            title="Admin Dashboard"
          >
            <FaUserShield aria-hidden="true" />
          </NavLink>
        )}

        <div className="profile-menu" ref={profileMenuRef}>
          <button
            type="button"
            className="profile-menu__button"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-haspopup="true"
            aria-label="Open profile menu"
          >
            <FaBars />
            <FaUserCircle />
          </button>

          <div
            className={`profile-dropdown${
              isMenuOpen ? " profile-dropdown--open" : ""
            }`}
            role="menu"
          >
            {!token ? (
              <>
                <NavLink
                  to="/login"
                  className="profile-dropdown__item"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className="profile-dropdown__item"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Register
                </NavLink>
              </>
            ) : (
              <>
                <div className="profile-dropdown__header">
                  <p className="profile-dropdown__email">
                    {user?.email || "Welcome"}
                  </p>
                  <p className="profile-dropdown__status">Logged in</p>
                </div>

                <div className="profile-dropdown__divider" />

                <NavLink
                  to="/my-bookings"
                  className={navLinkClass}
                  role="menuitem"
                  onClick={closeMenu}
                >
                  <FaCalendarAlt className="profile-dropdown__icon" aria-hidden="true" />
                  <span>My Bookings</span>
                </NavLink>

                <button
                  type="button"
                  className="profile-dropdown__item"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  <FaUser className="profile-dropdown__icon" />
                  <span>My Profile</span>
                </button>

                <button
                  type="button"
                  className="profile-dropdown__item"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  <FaHeart className="profile-dropdown__icon" />
                  <span>Wishlist</span>
                </button>

                <button
                  type="button"
                  className="profile-dropdown__item"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  <FaHome className="profile-dropdown__icon" />
                  <span>Become a Host</span>
                </button>

                {user?.role === "host" && (
                  <NavLink
                    to="/host"
                    className={navLinkClass}
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    <FaHome className="profile-dropdown__icon" aria-hidden="true" />
                    <span>Host Dashboard</span>
                  </NavLink>
                )}

                {user?.role === "admin" && (
                  <NavLink
                    to="/admin"
                    className={navLinkClass}
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    <FaUserShield className="profile-dropdown__icon" aria-hidden="true" />
                    <span>Admin Dashboard</span>
                  </NavLink>
                )}

                <div className="profile-dropdown__divider" />

                <button
                  type="button"
                  className="profile-dropdown__item"
                  role="menuitem"
                  onClick={() => {
                    closeMenu();
                    handleLogout();
                  }}
                >
                  <FaSignOutAlt className="profile-dropdown__icon" />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
