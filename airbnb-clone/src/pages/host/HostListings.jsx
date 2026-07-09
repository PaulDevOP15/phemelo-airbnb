import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getHostAccommodations,
  deleteAccommodation,
} from "../../services/accommodationService";
import getImageUrl from "../../utils/getImageUrl";
import {
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaStar,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import EmptyState from "../../components/EmptyState";
import { AdminListingsSkeleton } from "../../components/Skeleton";
import { showSuccess, showError } from "../../utils/toast";
import "../Admin.css";

const formatPrice = (price) =>
  price.toLocaleString("en-ZA", { maximumFractionDigits: 0 });

// Host listings — manage accommodations owned by the logged-in host
const HostListings = () => {
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const data = await getHostAccommodations();
        setListings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, []);

  const handleDelete = async (listingId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this listing?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteAccommodation(listingId);

      setListings((currentListings) =>
        currentListings.filter((listing) => listing._id !== listingId),
      );

      showSuccess("Listing deleted successfully!");
    } catch (error) {
      console.error(error);
      showError(error.response?.data?.message || "Failed to delete listing.");
    }
  };

  return (
    <section className="admin">
      <h1 className="page-title">My Listings</h1>
      <p className="admin__subtitle page-subtitle">
        View and manage your properties.
      </p>

      {isLoading ? (
        <AdminListingsSkeleton count={3} />
      ) : (
        <div className="admin__listings">
          {listings.length === 0 ? (
            <EmptyState
              title="No listings available."
              message="Create your first listing to start hosting guests."
            />
          ) : (
            listings.map((listing) => (
            <article key={listing._id} className="admin-card">
              <div className="admin-card__image">
                <img
                  src={getImageUrl(listing.images?.[0])}
                  alt={listing.title}
                />
              </div>

              <div className="admin-card__content">
                <div className="admin-card__top">
                  <h3>{listing.title}</h3>

                  <span className="rating-badge">
                    <FaStar />
                    {listing.rating}
                  </span>
                </div>

                <p className="location">
                  <FaMapMarkerAlt />
                  {listing.location}
                </p>

                <div className="property-info">
                  <span>
                    <FaBed /> {listing.bedrooms} beds
                  </span>
                  <span>
                    <FaBath /> {listing.bathrooms} baths
                  </span>
                  <span>{listing.guests} guests</span>
                </div>

                <div className="admin-card__bottom">
                  <h2>R{formatPrice(listing.price)} / night</h2>

                  <div className="admin-actions">
                    <Link
                      to={`/host/listings/${listing._id}`}
                      className="edit-btn"
                    >
                      <FaEdit />
                      Edit
                    </Link>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDelete(listing._id)}
                    >
                      <FaTrash />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))
          )}
        </div>
      )}
    </section>
  );
};

export default HostListings;
