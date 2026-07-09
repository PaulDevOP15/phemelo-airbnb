import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  getAccommodations,
  deleteAccommodation,
} from "../services/accommodationService";
import { getDashboardStats } from "../services/dashboardService";
import getImageUrl from "../utils/getImageUrl";
import EmptyState from "../components/EmptyState";
import { AdminListingsSkeleton } from "../components/Skeleton";
import { showSuccess, showError } from "../utils/toast";
import {
  FaHome,
  FaCalendarAlt,
  FaUsers,
  FaMoneyBillWave,
  FaPlus,
} from "react-icons/fa";
import {
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaStar,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import "./Admin.css";

// Admin dashboard — platform stats and listing management
const Admin = () => {
  const [listings, setListings] = useState([]);
  const [isLoadingListings, setIsLoadingListings] = useState(true);

  const [stats, setStats] = useState({
    totalListings: 0,
    totalBookings: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  // Fetch listings and dashboard stats on mount
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const data = await getAccommodations();
        setListings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoadingListings(false);
      }
    };

    fetchListings();

    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchStats();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this listing?",
    );

    if (!confirmDelete) return;

    try {
      await deleteAccommodation(id);

      setListings((currentListings) =>
        currentListings.filter((listing) => listing._id !== id),
      );

      showSuccess("Listing deleted successfully!");
    } catch (error) {
      console.error(error);
      showError("Failed to delete listing.");
    }
  };

  return (
    <section className="admin">
      <h1 className="page-title">Admin Dashboard</h1>

      <p className="admin__subtitle page-subtitle">
        Manage all property listings from one place.
      </p>

      <div className="admin-stats">
        <div className="stat-card stat-card--listings">
          <div className="stat-icon stat-icon--listings">
            <FaHome aria-hidden="true" />
          </div>

          <div className="stat-card__content">
            <h4>Total Listings</h4>
            <p>{stats.totalListings}</p>
          </div>
        </div>

        <div className="stat-card stat-card--bookings">
          <div className="stat-icon stat-icon--bookings">
            <FaCalendarAlt aria-hidden="true" />
          </div>

          <div className="stat-card__content">
            <h4>Total Bookings</h4>
            <p>{stats.totalBookings}</p>
          </div>
        </div>

        <div className="stat-card stat-card--users">
          <div className="stat-icon stat-icon--users">
            <FaUsers aria-hidden="true" />
          </div>

          <div className="stat-card__content">
            <h4>Total Users</h4>
            <p>{stats.totalUsers}</p>
          </div>
        </div>

        <div className="stat-card stat-card--revenue">
          <div className="stat-icon stat-icon--revenue">
            <FaMoneyBillWave aria-hidden="true" />
          </div>

          <div className="stat-card__content">
            <h4>Total Revenue</h4>
            <p>R{stats.totalRevenue?.toLocaleString("en-ZA") || 0}</p>
          </div>
        </div>
      </div>

      <div className="admin__top-actions">
        <Link to="/admin/create" className="create-btn">
          <FaPlus />
          <span>Create Listing</span>
        </Link>

        <Link to="/admin/listings" className="booking-btn">
          <FaHome />
          <span>View All Listings</span>
        </Link>

        <Link to="/admin/bookings" className="booking-btn">
          <FaCalendarAlt />
          <span>Manage Bookings</span>
        </Link>

        <Link to="/admin/users" className="booking-btn">
          <FaUsers />
          <span>Manage Users</span>
        </Link>
      </div>

      <div className="admin__listings">
        {isLoadingListings ? (
          <AdminListingsSkeleton count={3} />
        ) : listings.length === 0 ? (
          <EmptyState title="No listings available." />
        ) : (
          listings.map((listing) => (
          <div key={listing._id} className="admin-card">
            <div className="admin-card__image">
              <img
                src={getImageUrl(listing.images?.[0])}
                alt={listing.title}
              />
            </div>

            <div className="admin-card__content">
              <div className="admin-card__top">
                <h3>{listing.title}</h3>

                <span className="rating-badge">
                  <FaStar />
                  {listing.rating}
                </span>
              </div>

              <p className="location">
                <FaMapMarkerAlt />
                {listing.location}
              </p>

              <div className="property-info">
                <span>
                  <FaUsers />
                  {listing.guests} Guests
                </span>

                <span>
                  <FaBed />
                  {listing.bedrooms} Beds
                </span>

                <span>
                  <FaBath />
                  {listing.bathrooms} Baths
                </span>
              </div>

              <div className="admin-card__bottom">
                <h2>R{listing.price}</h2>

                <div className="admin-actions">
                  <Link
                    to={`/admin/listings/${listing._id}`}
                    className="edit-btn"
                  >
                    <FaEdit />
                    Edit
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(listing._id)}
                  >
                    <FaTrash />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Admin;
