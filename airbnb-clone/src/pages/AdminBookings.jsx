import { useEffect, useState } from "react";
import { getBookings, updateBookingStatus } from "../services/bookingService";
import EmptyState from "../components/EmptyState";
import { TableSkeleton } from "../components/Skeleton";
import { showSuccess, showError } from "../utils/toast";
import "./AdminBookings.css";

// Admin bookings table — view and update booking status
const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadBookings() {
      try {
        const data = await getBookings();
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
      const data = await getBookings();
      setBookings(data);
    } catch (error) {
      console.error(error);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await updateBookingStatus(id, status);

      showSuccess(`Booking ${status} successfully!`);

      refreshBookings();
    } catch (error) {
      console.error(error);

      showError("Failed to update booking.");
    }
  };

  return (
    <section className="admin-bookings page-container">
      <h1 className="page-title">Booking Management</h1>

      {isLoading ? (
        <TableSkeleton rows={6} columns={8} />
      ) : bookings.length === 0 ? (
        <EmptyState
          title="No bookings yet."
          message="When guests reserve stays, bookings will appear here."
        />
      ) : (
        <div className="table-scroll">
          <table className="booking-table">
        <thead>
          <tr>
            <th>Customer</th>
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
                    className="confirm-btn"
                    onClick={() => changeStatus(booking._id, "confirmed")}
                  >
                    Confirm
                  </button>
                )}

                {booking.status !== "cancelled" && (
                  <button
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

export default AdminBookings;
