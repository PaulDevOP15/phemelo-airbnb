import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import getImageUrl from "../utils/getImageUrl";
import { isFavourite, toggleFavourite } from "../utils/favourites";
import { showInfo } from "../utils/toast";
import "./ListingCard.css";

// Listing card — grid item with favourites and rating badges
const formatPrice = (price) =>
  price.toLocaleString("en-ZA", { maximumFractionDigits: 0 });

const ListingCard = ({ listing }) => {
  const [isFavouriteState, setIsFavouriteState] = useState(() =>
    isFavourite(listing._id),
  );
  const [isAnimating, setIsAnimating] = useState(false);

  const toggleFavouriteHandler = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const saved = toggleFavourite(listing._id);
    setIsFavouriteState(saved);
    setIsAnimating(true);
    showInfo(saved ? "Added to favourites." : "Removed from favourites.");
  };

  useEffect(() => {
    if (!isAnimating) return undefined;

    const timer = setTimeout(() => setIsAnimating(false), 450);
    return () => clearTimeout(timer);
  }, [isAnimating]);

  const isGuestFavorite = listing.rating >= 4.8 && listing.reviews >= 10;
  const isNewListing = listing.reviews < 5;
  const imageAlt = `${listing.title} in ${listing.location}`;

  return (
    <article className="listing-card">
      <div className="listing-card__image-wrap">
        <Link
          to={`/locations/${listing._id}`}
          className="listing-card__image-link"
        >
          <img src={getImageUrl(listing.images[0])} alt={imageAlt} />

          <div className="listing-card__badges">
            {isGuestFavorite && (
              <span className="listing-card__badge listing-card__badge--favorite">
                Guest favorite
              </span>
            )}
            {isNewListing && !isGuestFavorite && (
              <span className="listing-card__badge listing-card__badge--new">
                New
              </span>
            )}
          </div>
        </Link>

        <button
          type="button"
          className={`listing-card__favourite${
            isFavouriteState ? " listing-card__favourite--active" : ""
          }${isAnimating ? " listing-card__favourite--animating" : ""}`}
          onClick={toggleFavouriteHandler}
          aria-label={
            isFavouriteState ? "Remove from favourites" : "Add to favourites"
          }
          aria-pressed={isFavouriteState}
        >
          {isFavouriteState ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
        </button>
      </div>

      <div className="listing-card__details">
        <Link
          to={`/locations/${listing._id}`}
          className="listing-card__details-link"
        >
          <h2 className="listing-card__title">{listing.title}</h2>

          <p className="listing-card__location">{listing.location}</p>

          <p className="listing-card__meta">
            {listing.guests} guests · {listing.bedrooms} bedrooms ·{" "}
            {listing.bathrooms} bathrooms
          </p>

          <p className="listing-card__description">{listing.description}</p>

          <p className="listing-card__rating">
            <FaStar className="listing-card__star" aria-hidden="true" />
            <span className="listing-card__rating-value">{listing.rating}</span>
            <span className="listing-card__reviews">
              ({listing.reviews} reviews)
            </span>
          </p>
        </Link>
      </div>

      <div className="listing-card__price">
        <span className="listing-card__price-amount">
          R{formatPrice(listing.price)}
        </span>

        <span className="listing-card__price-label">/ night</span>
      </div>
    </article>
  );
};

export default ListingCard;
