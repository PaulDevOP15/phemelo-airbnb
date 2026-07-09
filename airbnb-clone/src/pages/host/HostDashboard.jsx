import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getHostDashboardStats } from "../../services/dashboardService";
import {
  FaHome,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaPlus,
} from "react-icons/fa";
import "../Admin.css";

// Host dashboard overview — listing and booking summary stats
const HostDashboard = () => {
  const [stats, setStats] = useState({
    totalListings: 0,
    activeBookings: 0,
    confirmedBookings: 0,
    cancelledBookings: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getHostDashboardStats();
        setStats({
          totalListings: data.totalListings ?? 0,
          activeBookings: data.activeBookings ?? data.pendingBookings ?? 0,
          confirmedBookings: data.confirmedBookings ?? 0,
          cancelledBookings: data.cancelledBookings ?? 0,
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="admin">
      <h1 className="page-title">Host Dashboard</h1>
      <p className="admin__subtitle page-subtitle">
        Manage your listings and bookings.
      </p>

      <div className="admin__top-actions">
        <Link to="/host/create" className="create-btn">
          <FaPlus aria-hidden="true" />
          Create Listing
        </Link>

        <Link to="/host/bookings" className="booking-btn">
          <FaCalendarAlt aria-hidden="true" />
          Manage Bookings
        </Link>
      </div>

      <div className="admin-stats admin-stats--host">
        <div className="stat-card stat-card--listings">
          <div className="stat-icon stat-icon--listings">
            <FaHome aria-hidden="true" />
          </div>
          <div className="stat-card__content">
            <h4>Total Listings</h4>
            <p>{stats.totalListings}</p>
          </div>
        </div>

        <div className="stat-card stat-card--active">
          <div className="stat-icon stat-icon--active">
            <FaCalendarAlt aria-hidden="true" />
          </div>
          <div className="stat-card__content">
            <h4>Active Bookings</h4>
            <p>{stats.activeBookings}</p>
          </div>
        </div>

        <div className="stat-card stat-card--confirmed">
          <div className="stat-icon stat-icon--confirmed">
            <FaCheckCircle aria-hidden="true" />
          </div>
          <div className="stat-card__content">
            <h4>Confirmed Bookings</h4>
            <p>{stats.confirmedBookings}</p>
          </div>
        </div>

        <div className="stat-card stat-card--cancelled">
          <div className="stat-icon stat-icon--cancelled">
            <FaTimesCircle aria-hidden="true" />
          </div>
          <div className="stat-card__content">
            <h4>Cancelled Bookings</h4>
            <p>{stats.cancelledBookings}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HostDashboard;
