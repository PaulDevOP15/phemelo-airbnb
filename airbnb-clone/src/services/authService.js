import api from "../api/axios";

// Registers a new user account
const registerUser = async (userData) => {
  try {
    const response = await api.post("/users/register", userData);
    return response.data;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
};

// Authenticates a user and returns a JWT
const loginUser = async (email, password) => {
  try {
    const response = await api.post("/users/login", {
      email,
      password,
    });

    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export { registerUser, loginUser };
