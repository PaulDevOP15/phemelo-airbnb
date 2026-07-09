import { useEffect, useState } from "react";
import {
  getHostBookings,
  updateBookingStatus,
} from "../../services/bookingService";
import EmptyState from "../../components/EmptyState";
import { TableSkeleton } from "../../components/Skeleton";
import { showSuccess, showError } from "../../utils/toast";
import "../AdminBookings.css";

// Host bookings — reservations for the logged-in host's listings
const HostBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadBookings() {
      try {
        const data = await getHostBookings();
        if (isMounted) {
          setBookings(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadBookings();

    return () => {
      isMounted = false;
    };
  }, []);

  const refreshBookings = async () => {
    try {
      const data = await getHostBookings();
      setBookings(data);
    } catch (error) {
      console.error(error);
    }
  };

  const changeStatus = async (bookingId, status) => {
    try {
      await updateBookingStatus(bookingId, status);

      showSuccess(`Booking ${status} successfully!`);

      refreshBookings();
    } catch (error) {
      console.error(error);
      showError(error.response?.data?.message || "Failed to update booking.");
    }
  };

  return (
    <section className="admin-bookings">
      <h1 className="page-title">Host Bookings</h1>
      <p className="admin__subtitle page-subtitle">
        Manage bookings for your listings.
      </p>

      {isLoading ? (
        <TableSkeleton rows={5} columns={8} />
      ) : bookings.length === 0 ? (
        <EmptyState
          title="No bookings yet."
          message="When guests book your properties, reservations will appear here."
        />
      ) : (
        <div className="table-scroll">
          <table className="booking-table">
        <thead>
          <tr>
            <th>Guest</th>
            <th>Accommodation</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Guests</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>{booking.user?.email}</td>
              <td>{booking.accommodation?.title}</td>
              <td>{new Date(booking.checkIn).toLocaleDateString()}</td>
              <td>{new Date(booking.checkOut).toLocaleDateString()}</td>
              <td>{booking.guests}</td>
              <td>R{booking.totalPrice}</td>
              <td>
                <span className={`status ${booking.status}`}>
                  {booking.status}
                </span>
              </td>
              <td>
                {booking.status !== "confirmed" && (
                  <button
                    type="button"
                    className="confirm-btn"
                    onClick={() => changeStatus(booking._id, "confirmed")}
                  >
                    Confirm
                  </button>
                )}

                {booking.status !== "cancelled" && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => changeStatus(booking._id, "cancelled")}
                  >
                    Cancel
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default HostBookings;
