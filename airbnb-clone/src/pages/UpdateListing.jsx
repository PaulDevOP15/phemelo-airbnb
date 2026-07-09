import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getAccommodationById,
  updateAccommodation,
} from "../services/accommodationService";
import ImageUploadGallery from "../components/ImageUploadGallery";
import LoadingSpinner from "../components/LoadingSpinner";
import { showSuccess, showError } from "../utils/toast";
import "./CreateListing.css";

const getListingsPath = () => {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  return user?.role === "host" ? "/host/listings" : "/admin/listings";
};

// Edit listing form — loads existing data and updates via API
const UpdateListing = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [existingImages, setExistingImages] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    description: "",
    guests: 1,
    bedrooms: 1,
    bathrooms: 1,
    price: "",
    rating: 5,
    amenities: "",
    cleaningFee: 0,
    serviceFee: 0,
    occupancyTaxes: 0,
    weeklyDiscount: 0,
  });

  const [newImages, setNewImages] = useState([]);
  const [imageError, setImageError] = useState("");

  // Load existing listing data into the form
  useEffect(() => {
    const fetchListing = async () => {
      try {
        const data = await getAccommodationById(id);

        setListing(data);
        setExistingImages(data.images || []);

        setFormData({
          title: data.title,
          location: data.location,
          description: data.description,
          guests: data.guests,
          bedrooms: data.bedrooms,
          bathrooms: data.bathrooms,
          price: data.price,
          rating: data.rating,
          amenities: data.amenities.join(","),
          cleaningFee: data.cleaningFee,
          serviceFee: data.serviceFee,
          occupancyTaxes: data.occupancyTaxes,
          weeklyDiscount: data.weeklyDiscount,
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchListing();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (existingImages.length + newImages.length === 0) {
      setImageError("Please keep or upload at least one image.");
      return;
    }

    try {
      const submissionData = new FormData();

      submissionData.append("title", formData.title);
      submissionData.append("location", formData.location);
      submissionData.append("description", formData.description);
      submissionData.append("guests", formData.guests);
      submissionData.append("bedrooms", formData.bedrooms);
      submissionData.append("bathrooms", formData.bathrooms);
      submissionData.append("price", formData.price);
      submissionData.append("rating", formData.rating);
      submissionData.append("cleaningFee", formData.cleaningFee);
      submissionData.append("serviceFee", formData.serviceFee);
      submissionData.append("occupancyTaxes", formData.occupancyTaxes);
      submissionData.append("weeklyDiscount", formData.weeklyDiscount);
      submissionData.append("amenities", formData.amenities);
      submissionData.append("existingImages", JSON.stringify(existingImages));

      newImages.forEach((file) => {
        submissionData.append("images", file);
      });

      await updateAccommodation(id, submissionData);

      showSuccess("Listing updated successfully!");

      navigate(getListingsPath());
    } catch (error) {
      console.error(error);
      showError(error.response?.data?.message || "Failed to update listing.");
    }
  };

  if (!listing) {
    return (
      <section className="create-listing page-container">
        <div className="create-listing__card">
          <LoadingSpinner message="Loading listing..." />
        </div>
      </section>
    );
  }

  return (
    <section className="create-listing">
      <div className="create-listing__card">
        <h1 className="create-listing__title">Update Listing</h1>

        <form className="create-listing__form" onSubmit={handleSubmit}>
          <div className="create-listing__row create-listing__row--split">
            <div className="create-listing__field">
              <label htmlFor="title">Listing Name</label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="create-listing__field-group">
              <div className="create-listing__field create-listing__field--small">
                <label htmlFor="bedrooms">Rooms</label>
                <input
                  id="bedrooms"
                  type="number"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleChange}
                />
              </div>

              <div className="create-listing__field create-listing__field--small">
                <label htmlFor="bathrooms">Baths</label>
                <input
                  id="bathrooms"
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleChange}
                />
              </div>

              <div className="create-listing__field create-listing__field--type">
                <label htmlFor="listing-type">Type</label>
                <select
                  id="listing-type"
                  className="create-listing__type-select"
                  defaultValue="Apartment"
                >
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Villa">Villa</option>
                  <option value="Cottage">Cottage</option>
                </select>
              </div>
            </div>
          </div>

          <div className="create-listing__row create-listing__row--split">
            <div className="create-listing__field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="location-mirror">Location</label>
              <input
                id="location-mirror"
                type="text"
                value={formData.location}
                readOnly
                tabIndex={-1}
                className="create-listing__mirror-input"
              />
            </div>
          </div>

          <div className="create-listing__row create-listing__row--split create-listing__row--tall">
            <div className="create-listing__field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="amenities">Amenities</label>
              <div className="create-listing__amenities-row">
                <input
                  id="amenities"
                  type="text"
                  name="amenities"
                  value={formData.amenities}
                  onChange={handleChange}
                  placeholder="Wifi,Pool,Kitchen,Parking"
                />
                <button type="button" className="create-listing__add-btn">
                  Add
                </button>
              </div>
            </div>
          </div>

          <div className="create-listing__images-section">
            <ImageUploadGallery
              existingImages={existingImages}
              newFiles={newImages}
              onExistingImagesChange={setExistingImages}
              onNewFilesChange={setNewImages}
              imageError={imageError}
              setImageError={setImageError}
            />
          </div>

          <div className="create-listing__extra-fields">
            <div className="create-listing__field">
              <label htmlFor="guests">Guests</label>
              <input
                id="guests"
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="price">Price Per Night</label>
              <input
                id="price"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="rating">Rating</label>
              <input
                id="rating"
                type="number"
                step="0.1"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="cleaningFee">Cleaning Fee</label>
              <input
                id="cleaningFee"
                type="number"
                name="cleaningFee"
                value={formData.cleaningFee}
                onChange={handleChange}
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="serviceFee">Service Fee</label>
              <input
                id="serviceFee"
                type="number"
                name="serviceFee"
                value={formData.serviceFee}
                onChange={handleChange}
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="occupancyTaxes">Occupancy Taxes</label>
              <input
                id="occupancyTaxes"
                type="number"
                name="occupancyTaxes"
                value={formData.occupancyTaxes}
                onChange={handleChange}
              />
            </div>

            <div className="create-listing__field">
              <label htmlFor="weeklyDiscount">Weekly Discount</label>
              <input
                id="weeklyDiscount"
                type="number"
                name="weeklyDiscount"
                value={formData.weeklyDiscount}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="create-listing__actions">
            <button
              type="submit"
              className="create-listing__btn create-listing__btn--create"
            >
              Save Changes
            </button>

            <button
              type="button"
              className="create-listing__btn create-listing__btn--cancel"
              onClick={() => navigate(getListingsPath())}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default UpdateListing;
