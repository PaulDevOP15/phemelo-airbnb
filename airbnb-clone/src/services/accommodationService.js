import api from "../api/axios";

// Fetches all public accommodations
const getAccommodations = async () => {
  try {
    const response = await api.get("/accommodations");
    return response.data;
  } catch (error) {
    console.error("Error fetching accommodations:", error);
    throw error;
  }
};

// Fetches a single accommodation by id
const getAccommodationById = async (id) => {
  try {
    const response = await api.get(`/accommodations/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching accommodation:", error);
    throw error;
  }
};

// Creates a new accommodation (host or admin)
const createAccommodation = async (accommodationData) => {
  try {
    const response = await api.post("/accommodations", accommodationData);

    return response.data;
  } catch (error) {
    console.error("Error creating accommodation:", error);
    throw error;
  }
};

// Updates an existing accommodation
const updateAccommodation = async (id, accommodationData) => {
  try {
    const response = await api.put(`/accommodations/${id}`, accommodationData);

    return response.data;
  } catch (error) {
    console.error("Error updating accommodation:", error);
    throw error;
  }
};

// Fetches accommodations owned by the logged-in host
const getHostAccommodations = async () => {
  try {
    const response = await api.get("/accommodations/host/mine");
    return response.data;
  } catch (error) {
    console.error("Error fetching host accommodations:", error);
    throw error;
  }
};

// Deletes an accommodation
const deleteAccommodation = async (id) => {
  try {
    const response = await api.delete(`/accommodations/${id}`);

    return response.data;
  } catch (error) {
    console.error("Error deleting accommodation:", error);
    throw error;
  }
};

export {
  getAccommodations,
  getHostAccommodations,
  getAccommodationById,
  createAccommodation,
  updateAccommodation,
  deleteAccommodation,
};
