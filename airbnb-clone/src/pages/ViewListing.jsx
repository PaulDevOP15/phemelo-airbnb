import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAccommodations } from "../services/accommodationService";
import getImageUrl from "../utils/getImageUrl";
import EmptyState from "../components/EmptyState";
import { TableSkeleton } from "../components/Skeleton";
import "./ViewListing.css";

// Admin table view of all listings
const ViewListing = () => {
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const data = await getAccommodations();
        setListings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, []);

  return (
    <section className="view-listings page-container">
      <h1 className="page-title">View Listings</h1>

      {isLoading ? (
        <TableSkeleton rows={6} columns={8} />
      ) : listings.length === 0 ? (
        <EmptyState title="No listings available." />
      ) : (
        <div className="table-scroll">
          <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Property</th>
            <th>Location</th>
            <th>Guests</th>
            <th>Price</th>
            <th>Action</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {listings.map((listing) => (
            <tr key={listing._id}>
              <td>{listing._id}</td>

              <td>
                <img
                  src={getImageUrl(listing.images[0])}
                  alt={listing.title}
                  className="listing-thumbnail"
                />
              </td>

              <td>{listing.title}</td>

              <td>{listing.location}</td>

              <td>{listing.guests}</td>

              <td>R{listing.price}</td>

              <td>{listing.rating} ⭐</td>

              <td>
                <Link
                  to={`/admin/listings/${listing._id}`}
                  className="edit-link"
                >
                  Edit
                </Link>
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

export default ViewListing;
