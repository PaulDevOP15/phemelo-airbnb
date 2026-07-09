import api from "../api/axios";

// Fetches all registered users (admin)
const getAllUsers = async () => {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

// Fetches all host accounts (admin)
const getAllHosts = async () => {
  try {
    const response = await api.get("/users/hosts");
    return response.data;
  } catch (error) {
    console.error("Error fetching hosts:", error);
    throw error;
  }
};

export { getAllUsers, getAllHosts };
