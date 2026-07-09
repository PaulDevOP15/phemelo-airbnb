import api from "../api/axios";

// Fetches bookings for properties owned by the logged-in host
const getHostBookings = async () => {
  try {
    const response = await api.get("/bookings/host");
    return response.data;
  } catch (error) {
    console.error("Error fetching host bookings:", error);
    throw error;
  }
};

// Fetches all bookings (admin)
const getBookings = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.get("/bookings", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching bookings:", error);
    throw error;
  }
};

// Fetches bookings for the logged-in guest
const getMyBookings = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.get("/bookings/my-bookings", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// Creates a new booking reservation
const createBooking = async (bookingData) => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.post("/bookings", bookingData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error creating booking:", error);
    throw error;
  }
};

// Updates booking status (confirmed or cancelled)
const updateBookingStatus = async (id, status) => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.put(
      `/bookings/${id}`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// Deletes a booking record
const deleteBooking = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.delete(`/bookings/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error deleting booking:", error);
    throw error;
  }
};

export {
  getBookings,
  getHostBookings,
  getMyBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking,
};
