import ListingCard from "./ListingCard";
import "./ListingGrid.css";

// Responsive grid wrapper for listing cards
const ListingGrid = ({ listings }) => {
  return (
    <div className="listing-list">
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} />
      ))}
    </div>
  );
};

export default ListingGrid;
