import api from "../api/axios";

// Fetches summary statistics for the admin dashboard
const getDashboardStats = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.get("/dashboard", {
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

// Fetches summary statistics for the host dashboard
const getHostDashboardStats = async () => {
  try {
    const response = await api.get("/dashboard/host");
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export { getDashboardStats, getHostDashboardStats };
