import { useEffect, useState } from "react";
import { getMyBookings, deleteBooking } from "../services/bookingService";
import EmptyState from "../components/EmptyState";
import { BookingCardsSkeleton } from "../components/Skeleton";
import { showSuccess, showError } from "../utils/toast";

import "./MyBookings.css";

// Guest bookings page — view and cancel the user's reservations
const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getMyBookings();
        setBookings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    const confirmCancel = window.confirm("Cancel this booking?");

    if (!confirmCancel) return;

    try {
      await deleteBooking(id);

      setBookings((currentBookings) =>
        currentBookings.filter((booking) => booking._id !== id),
      );

      showSuccess("Booking cancelled.");
    } catch (error) {
      console.error(error);
      showError("Failed to cancel booking.");
    }
  };

  return (
    <section className="my-bookings page-container">
      <h1 className="page-title">My Bookings</h1>

      {isLoading ? (
        <BookingCardsSkeleton count={3} />
      ) : bookings.length === 0 ? (
        <EmptyState
          title="No bookings yet."
          message="When you reserve a stay, your bookings will appear here."
        />
      ) : (
        bookings.map((booking) => (
          <div key={booking._id} className="booking-card">
            <h2>{booking.accommodation?.title}</h2>

            <p>
              <strong>Location:</strong> {booking.accommodation?.location}
            </p>

            <p>
              <strong>Guests:</strong> {booking.guests}
            </p>

            <p>
              <strong>Check In:</strong>{" "}
              {new Date(booking.checkIn).toLocaleDateString()}
            </p>

            <p>
              <strong>Check Out:</strong>{" "}
              {new Date(booking.checkOut).toLocaleDateString()}
            </p>

            <p>
              <strong>Total:</strong> R{booking.totalPrice}
            </p>

            <button
              className="cancel-btn"
              onClick={() => handleCancel(booking._id)}
            >
              Cancel Booking
            </button>
          </div>
        ))
      )}
    </section>
  );
};

export default MyBookings;
