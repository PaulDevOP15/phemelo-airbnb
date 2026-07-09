import { useState, useEffect, useMemo } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { createBooking } from "../services/bookingService";

import { getAccommodationById } from "../services/accommodationService";

import getImageUrl from "../utils/getImageUrl";

import {

  calculateNights,

  getTodayString,

  validateBookingDates,

} from "../utils/bookingDates";

import { isFavourite, toggleFavourite } from "../utils/favourites";

import { showSuccess, showError, showInfo } from "../utils/toast";

import { GallerySkeleton } from "../components/Skeleton";

import EmptyState from "../components/EmptyState";

import FullscreenGallery from "../components/FullscreenGallery";

import HostCard from "../components/HostCard";

import ReviewSummary from "../components/ReviewSummary";

import ContactHostModal from "../components/ContactHostModal";

import MeetHostSection from "../components/MeetHostSection";

import {

  FaStar,

  FaShareAlt,

  FaHeart,

  FaRegHeart,

  FaWifi,

  FaSwimmingPool,

  FaUtensils,

  FaCar,

  FaCheck,

} from "react-icons/fa";

import {
  formatReviewDate,
  getGuestReviews,
  getHostDisplay,
  getHostHeaderText,
} from "../utils/listingDisplay";

import {
  getHouseRules,
  getMeetHostDisplay,
  getReviewCategories,
} from "../utils/listingDetails";

import "./LocationDetails.css";

// Location Details Page
// Displays accommodation information, booking options, and guest reviews.

const amenityIconMap = {

  Wifi: FaWifi,

  Pool: FaSwimmingPool,

  Kitchen: FaUtensils,

  Parking: FaCar,

};



const formatPrice = (price) =>
  // Format currency using South African locale
  price.toLocaleString("en-ZA", { maximumFractionDigits: 0 });



const renderStars = (rating) =>

  Array.from({ length: 5 }, (_, index) => (

    <FaStar

      key={index}

      className={`review-card__star${

        index < rating ? " review-card__star--filled" : ""

      }`}

      aria-hidden="true"

    />

  ));



const LocationDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const today = getTodayString();



  const [listing, setListing] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");



  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [checkIn, setCheckIn] = useState("");

  const [checkOut, setCheckOut] = useState("");

  const [bookingGuests, setBookingGuests] = useState(1);

  const [isSaved, setIsSaved] = useState(false);

  const [showFullDescription, setShowFullDescription] = useState(false);

  const [galleryOpen, setGalleryOpen] = useState(false);

  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  const [isReserving, setIsReserving] = useState(false);

  const [contactHostOpen, setContactHostOpen] = useState(false);

  // Fetch accommodation data when the route id changes
  useEffect(() => {

    const fetchAccommodation = async () => {

      try {

        const data = await getAccommodationById(id);

        setListing(data);

        setIsSaved(isFavourite(data._id));

      } catch (fetchError) {

        console.error(fetchError);

        setError("Listing not found.");

      } finally {

        setLoading(false);

      }

    };



    fetchAccommodation();

  }, [id]);

  // Calculate booking totals and validate selected dates
  const nights = useMemo(

    () => calculateNights(checkIn, checkOut),

    [checkIn, checkOut],

  );



  const dateValidation = useMemo(

    () => validateBookingDates(checkIn, checkOut),

    [checkIn, checkOut],

  );



  const minCheckOut = checkIn
    // Prevent users from selecting a checkout date before check-in
    ? new Date(new Date(`${checkIn}T00:00:00`).getTime() + 86400000)

        .toISOString()

        .split("T")[0]

    : today;



  const canReserve =

    dateValidation.valid &&

    listing &&

    bookingGuests <= listing.guests &&

    !isReserving &&

    !bookingConfirmed;



  const subtotal = listing ? listing.price * nights : 0;



  const total = listing

    ? subtotal +

      listing.cleaningFee +

      listing.serviceFee +

      listing.occupancyTaxes -

      listing.weeklyDiscount

    : 0;



  const openGallery = (index) => {

    setGalleryStartIndex(index);

    setGalleryOpen(true);

  };



  const handleSaveToggle = () => {

    if (!listing) return;



    const saved = toggleFavourite(listing._id);

    setIsSaved(saved);

    showInfo(saved ? "Saved to favourites." : "Removed from favourites.");

  };



  const handleShare = async () => {

    try {

      await navigator.clipboard.writeText(window.location.href);

      showSuccess("Link copied to clipboard.");

    } catch {

      showInfo("Share this listing using your browser menu.");

    }

  };

  // Handle booking submission — requires authentication
  const handleReserve = async () => {

    const token = localStorage.getItem("token");



    if (!token) {

      showError("Please login before booking.");

      navigate("/login");

      return;

    }



    if (!dateValidation.valid) {

      showError(dateValidation.message);

      return;

    }



    if (bookingGuests > listing.guests) {

      showError(`This listing allows up to ${listing.guests} guests.`);

      return;

    }



    setIsReserving(true);



    try {

      await createBooking({

        accommodation: listing._id,

        checkIn,

        checkOut,

        guests: bookingGuests,

        totalPrice: total,

      });



      setBookingConfirmed(true);

      showSuccess("Booking confirmed!");

    } catch (reserveError) {

      console.error(reserveError);

      showError(

        reserveError.response?.data?.message || "Booking failed. Please try again.",

      );

    } finally {

      setIsReserving(false);

    }

  };



  if (loading) {

    return (

      <section className="location-details page-container">

        <div className="skeleton skeleton-line skeleton-line--title location-details-skeleton__title" />

        <GallerySkeleton />

        <div className="details-layout">

          <div className="skeleton skeleton-line skeleton-line--long" />

          <div className="skeleton booking-card-skeleton" />

        </div>

      </section>

    );

  }



  if (error) {

    return (

      <section className="location-details page-container">

        <EmptyState title="Listing not found." message={error} />

      </section>

    );

  }



  const sideImages = listing.images.slice(1, 5);

  const sleepImage =

    listing.images.length > 2 ? listing.images[2] : listing.images[0];

  // Resolve host, review, and rules data for display sections
  const hostDisplay = getHostDisplay(listing);

  const guestReviews = getGuestReviews(listing);

  const visibleReviews = guestReviews.slice(0, 6);

  const reviewCategories = getReviewCategories(listing);

  const houseRules = getHouseRules(listing);

  const meetHostDisplay = getMeetHostDisplay(listing, hostDisplay);

  const contactHostName =
    meetHostDisplay?.name || hostDisplay?.name || "your host";



  const guestOptions = Array.from(

    { length: listing.guests },

    (_, index) => index + 1,

  );



  const getAmenityIcon = (amenity) => {

    const Icon = amenityIconMap[amenity] || FaCheck;

    return <Icon className="amenity-row__icon" aria-hidden="true" />;

  };



  return (

    <section className="location-details page-container">

      <header className="details-header">

        <div className="details-header__main">

          <h1>{listing.title}</h1>



          <div className="details-header__meta">

            <span className="details-header__rating">

              <FaStar className="details-header__star" />

              {listing.rating}

            </span>

            <span className="details-header__dot">·</span>

            <span>{listing.reviews} reviews</span>

            <span className="details-header__dot">·</span>

            <span>{listing.location}</span>

          </div>

        </div>



        <div className="details-header__actions">

          <button

            type="button"

            className="details-header__action-btn"

            onClick={handleShare}

          >

            <FaShareAlt />

            Share

          </button>



          <button

            type="button"

            className={`details-header__action-btn${

              isSaved ? " details-header__action-btn--saved" : ""

            }`}

            onClick={handleSaveToggle}

          >

            {isSaved ? <FaHeart /> : <FaRegHeart />}

            Save

          </button>

        </div>

      </header>



      <div className="gallery">

        <div

          className={`gallery__grid gallery__grid--${Math.min(listing.images.length, 5)}`}

        >

          <button

            type="button"

            className="gallery__item gallery__item--cover gallery__item--clickable"

            onClick={() => openGallery(0)}

          >

            <img

              src={getImageUrl(listing.images[0])}

              alt={`${listing.title} main`}

            />

          </button>



          {sideImages.map((image, index) => (

            <button

              key={index}

              type="button"

              className="gallery__item gallery__item--side gallery__item--clickable"

              onClick={() => openGallery(index + 1)}

            >

              <img

                src={getImageUrl(image)}

                alt={`${listing.title} ${index + 2}`}

              />

            </button>

          ))}

        </div>



        <button

          type="button"

          className="gallery__show-all"

          onClick={() => openGallery(0)}

        >

          Show all photos

        </button>

      </div>



      <div className="details-layout">

        <div className="details-main">

          <section className="host-section">

            <h2>{getHostHeaderText(hostDisplay)}</h2>

            <p>

              {listing.guests} guests · {listing.bedrooms} bedrooms ·{" "}

              {listing.bathrooms} bathrooms

            </p>

          </section>



          <hr className="section-divider" />



          <section className="description-section">

            <p

              className={`description-section__text${

                showFullDescription

                  ? " description-section__text--expanded"

                  : ""

              }`}

            >

              {listing.description}

            </p>



            {!showFullDescription && (

              <button

                type="button"

                className="text-link-btn"

                onClick={() => setShowFullDescription(true)}

              >

                Show more

              </button>

            )}

          </section>



          <hr className="section-divider" />



          <section className="amenities-section">

            <h2>What this place offers</h2>



            <div className="amenities-grid">

              {listing.amenities.map((amenity) => (

                <div key={amenity} className="amenity-row">

                  {getAmenityIcon(amenity)}

                  <span>{amenity}</span>

                </div>

              ))}

            </div>

          </section>



          <hr className="section-divider" />



          {hostDisplay?.hasProfile && (

            <>

              <HostCard

                host={hostDisplay}

                listingRating={listing.rating}

                location={listing.location}

              />



              <hr className="section-divider" />

            </>

          )}



          <section className="sleep-section">

            <h2>Where you&apos;ll sleep</h2>



            <div className="sleep-card">

              <img src={getImageUrl(sleepImage)} alt={`${listing.title} bedroom`} />

              <p>Bedroom 1</p>

            </div>

          </section>



          <hr className="section-divider" />



          <section className="reviews-section">

            <div className="reviews-section__header">

              <FaStar className="reviews-section__star" />

              <h2>

                {listing.rating} · {listing.reviews} reviews

              </h2>

            </div>



            <ReviewSummary categories={reviewCategories} />



            <div className="reviews-grid">

              {visibleReviews.length > 0 ? (

                visibleReviews.map((review) => (

                  <article

                    key={review.reviewerName + review.date}

                    className="review-card"

                  >

                    {review.avatar ? (

                      <img

                        src={review.avatar}

                        alt={`${review.reviewerName} avatar`}

                        className="review-card__avatar-img"

                      />

                    ) : (

                      <div className="review-card__avatar">

                        {review.reviewerName.charAt(0)}

                      </div>

                    )}

                    <div>

                      <p className="review-card__name">{review.reviewerName}</p>

                      <div

                        className="review-card__rating"

                        aria-label={`${review.rating} out of 5 stars`}

                      >

                        {renderStars(review.rating)}

                      </div>

                      <p className="review-card__date">

                        {formatReviewDate(review.date)}

                      </p>

                      <p className="review-card__text">{review.comment}</p>

                    </div>

                  </article>

                ))

              ) : (

                <p className="reviews-section__empty">No reviews yet.</p>

              )}

            </div>

          </section>



          <hr className="section-divider" />



          <section className="things-section">

            <h2>Things to know</h2>



            <div className="things-grid">

              <div className="things-column">

                <h3>House rules</h3>

                {houseRules.map((rule) => (

                  <p key={rule} className="things-column__rule">

                    <FaCheck

                      className="things-column__icon things-column__icon--check"

                      aria-hidden="true"

                    />

                    {rule}

                  </p>

                ))}

              </div>



              <div className="things-column">

                <h3>Safety &amp; property</h3>

                <p>Smoke alarm installed</p>

                <p>Carbon monoxide alarm installed</p>

                <p>Security cameras on exterior</p>

              </div>



              <div className="things-column things-column--cancellation">

                <h3>Cancellation policy</h3>

                <p className="cancellation-policy">

                  <strong>Free cancellation before 48 hours.</strong>

                </p>

                <p className="cancellation-policy">

                  After that, cancel before check-in for a partial refund.

                </p>

                <button type="button" className="cancellation-policy__link">

                  Learn more

                </button>

              </div>

            </div>

          </section>



          <hr className="section-divider" />



          <MeetHostSection

            host={meetHostDisplay}

            onContactHost={() => setContactHostOpen(true)}

          />

        </div>



        <aside className="booking-card">

          {!bookingConfirmed ? (

            <>

              <div className="booking-card__price">

                <span className="booking-card__amount">

                  R{formatPrice(listing.price)}

                </span>

                <span className="booking-card__per-night"> / night</span>

              </div>



              <div className="booking-card__inputs">

                <div className="booking-card__dates">

                  <label className="booking-card__field">

                    <span>Check-in</span>

                    <input

                      type="date"

                      value={checkIn}

                      min={today}

                      onChange={(event) => {

                        setCheckIn(event.target.value);

                        if (

                          checkOut &&

                          event.target.value >= checkOut

                        ) {

                          setCheckOut("");

                        }

                      }}

                    />

                  </label>



                  <label className="booking-card__field">

                    <span>Check-out</span>

                    <input

                      type="date"

                      value={checkOut}

                      min={minCheckOut}

                      disabled={!checkIn}

                      onChange={(event) => setCheckOut(event.target.value)}

                    />

                  </label>

                </div>



                <label className="booking-card__field booking-card__field--guests">

                  <span>Guests</span>

                  <select

                    value={bookingGuests}

                    onChange={(event) =>

                      setBookingGuests(Number(event.target.value))

                    }

                  >

                    {guestOptions.map((guestCount) => (

                      <option key={guestCount} value={guestCount}>

                        {guestCount} guest{guestCount > 1 ? "s" : ""}

                      </option>

                    ))}

                  </select>

                </label>

              </div>



              {nights > 0 && (

                <p className="booking-card__nights">

                  {nights} night{nights > 1 ? "s" : ""}

                </p>

              )}



              {!dateValidation.valid && checkIn && checkOut && (

                <p className="booking-card__error">{dateValidation.message}</p>

              )}



              <div className="price-breakdown">

                {nights > 0 && (

                  <p>

                    <span>

                      R{formatPrice(listing.price)} × {nights} night

                      {nights > 1 ? "s" : ""}

                    </span>

                    <span>R{formatPrice(subtotal)}</span>

                  </p>

                )}



                <p>

                  <span>Cleaning Fee</span>

                  <span>R{formatPrice(listing.cleaningFee)}</span>

                </p>



                <p>

                  <span>Service Fee</span>

                  <span>R{formatPrice(listing.serviceFee)}</span>

                </p>



                <p>

                  <span>Occupancy Taxes</span>

                  <span>R{formatPrice(listing.occupancyTaxes)}</span>

                </p>



                <p>

                  <span>Weekly Discount</span>

                  <span>-R{formatPrice(listing.weeklyDiscount)}</span>

                </p>



                <hr />



                <p className="total-price">

                  <span>Total</span>

                  <span>R{formatPrice(nights > 0 ? total : 0)}</span>

                </p>

              </div>



              <button

                type="button"

                className="reserve-btn"

                onClick={handleReserve}

                disabled={!canReserve}

              >

                {isReserving ? "Reserving..." : "Reserve"}

              </button>



              <button

                type="button"

                className="booking-card__contact-host"

                onClick={() => setContactHostOpen(true)}

              >

                Contact Host

              </button>

            </>

          ) : (

            <div className="booking-confirmation">

              <h2>Booking Confirmed!</h2>



              <p>

                <strong>Property:</strong> {listing.title}

              </p>



              <p>

                <strong>Location:</strong> {listing.location}

              </p>



              <p>

                <strong>Nights:</strong> {nights}

              </p>



              <p>

                <strong>Total:</strong> R{formatPrice(total)}

              </p>



              <p>Thank you for booking with Airbnb.</p>

            </div>

          )}

        </aside>

      </div>



      {galleryOpen && (

        <FullscreenGallery

          key={galleryStartIndex}

          images={listing.images}

          title={listing.title}

          startIndex={galleryStartIndex}

          onClose={() => setGalleryOpen(false)}

        />

      )}



      <ContactHostModal

        isOpen={contactHostOpen}

        hostName={contactHostName}

        onClose={() => setContactHostOpen(false)}

      />

    </section>

  );

};



export default LocationDetails;


