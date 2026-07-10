const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://phemelo-airbnb-backend-api.onrender.com";

// Resolve image paths from the API uploads folder or external URLs
const getImageUrl = (imagePath) => {
  if (!imagePath) {
    return "https://placehold.co/600x400?text=No+Image";
  }

  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("data:") ||
    imagePath.startsWith("blob:")
  ) {
    return imagePath;
  }

  if (imagePath.startsWith("/uploads/")) {
    return `${API_BASE_URL}${imagePath}`;
  }

  return imagePath;
};

export default getImageUrl;
