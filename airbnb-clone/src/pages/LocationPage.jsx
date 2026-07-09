import { useState, useEffect, useMemo } from "react";

import { useSearchParams, useNavigate } from "react-router-dom";

import { FaSearch } from "react-icons/fa";



import { getAccommodations } from "../services/accommodationService";

import { filterListings, getUniqueAmenities } from "../utils/filterListings";

import ListingGrid from "../components/ListingGrid";

import { ListingGridSkeleton } from "../components/Skeleton";

import EmptyState from "../components/EmptyState";

import "./LocationPage.css";

// Locations Page
// Lists accommodations with search and filter controls.

const LocationPage = () => {

  const [searchParams, setSearchParams] = useSearchParams();

  const navigate = useNavigate();



  const queryFromUrl = searchParams.get("q") || "";

  const locationFromSearch = searchParams.get("location") || "";

  const guestsFromSearch = searchParams.get("guests") || "";



  const [listings, setListings] = useState([]);

  const [isLoading, setIsLoading] = useState(true);



  const [searchQuery, setSearchQuery] = useState(queryFromUrl);

  const [selectedLocation, setSelectedLocation] = useState(locationFromSearch);

  const [selectedGuests, setSelectedGuests] = useState(guestsFromSearch);

  const [minBedrooms, setMinBedrooms] = useState("");

  const [minBathrooms, setMinBathrooms] = useState("");

  const [minRating, setMinRating] = useState("");

  const [selectedAmenities, setSelectedAmenities] = useState([]);



  const maxListingPrice =

    listings.length > 0

      ? Math.max(...listings.map((listing) => listing.price))

      : 5000;



  const [maxPrice, setMaxPrice] = useState(5000);

  const [syncedUrlKey, setSyncedUrlKey] = useState("");

  const urlKey = `${queryFromUrl}|${locationFromSearch}|${guestsFromSearch}`;

  // Keep filter inputs aligned with URL search parameters
  if (urlKey !== syncedUrlKey) {
    setSyncedUrlKey(urlKey);
    setSearchQuery(queryFromUrl);
    setSelectedLocation(locationFromSearch);
    setSelectedGuests(guestsFromSearch);
  }

  if (listings.length > 0 && maxPrice !== maxListingPrice) {
    setMaxPrice(maxListingPrice);
  }



  const locations = [...new Set(listings.map((listing) => listing.location))];



  const guestOptions = [

    ...new Set(listings.map((listing) => listing.guests)),

  ].sort((a, b) => a - b);



  const bedroomOptions = [

    ...new Set(listings.map((listing) => listing.bedrooms)),

  ].sort((a, b) => a - b);



  const bathroomOptions = [

    ...new Set(listings.map((listing) => listing.bathrooms)),

  ].sort((a, b) => a - b);



  const amenityOptions = getUniqueAmenities(listings);

  // Load all accommodations on mount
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

  // Filter listings using user selections
  const filteredListings = useMemo(

    () =>

      filterListings(listings, {

        searchQuery,

        selectedLocation,

        selectedGuests,

        maxPrice,

        minBedrooms,

        minBathrooms,

        minRating,

        selectedAmenities,

      }),

    [

      listings,

      searchQuery,

      selectedLocation,

      selectedGuests,

      maxPrice,

      minBedrooms,

      minBathrooms,

      minRating,

      selectedAmenities,

    ],

  );



  const syncUrlParams = (updates) => {

    const params = new URLSearchParams(searchParams);



    Object.entries(updates).forEach(([key, value]) => {

      if (value) {

        params.set(key, value);

      } else {

        params.delete(key);

      }

    });



    setSearchParams(params, { replace: true });

  };



  const handleSearchChange = (value) => {

    setSearchQuery(value);

    syncUrlParams({ q: value });

  };



  const toggleAmenity = (amenity) => {

    setSelectedAmenities((current) =>

      current.includes(amenity)

        ? current.filter((item) => item !== amenity)

        : [...current, amenity],

    );

  };



  const clearFilters = () => {

    setSearchQuery("");

    setSelectedLocation("");

    setSelectedGuests("");

    setMinBedrooms("");

    setMinBathrooms("");

    setMinRating("");

    setSelectedAmenities([]);

    setMaxPrice(maxListingPrice);

    navigate("/locations");

  };



  const hasActiveFilters =

    searchQuery ||

    selectedLocation ||

    selectedGuests ||

    minBedrooms ||

    minBathrooms ||

    minRating ||

    selectedAmenities.length > 0 ||

    maxPrice < maxListingPrice;



  const resultLabel =

    filteredListings.length === 1

      ? "1 place to stay"

      : `${filteredListings.length} places to stay`;



  return (

    <section className="location-page">

      <header className="location-page__header">

        <h1>{resultLabel}</h1>

      </header>



      <div className="location-page__search">

        <FaSearch className="location-page__search-icon" aria-hidden="true" />

        <input

          type="search"

          className="location-page__search-input"

          placeholder="Search by title or location..."

          value={searchQuery}

          onChange={(event) => handleSearchChange(event.target.value)}

          aria-label="Search listings by title or location"

        />

      </div>



      <div className="location-page__filters">

        <div className="filter-group">

          <span className="filter-group__label">Location</span>



          <div className="filter-pills">

            {locations.map((location) => (

              <button

                key={location}

                type="button"

                onClick={() => {

                  const next =

                    selectedLocation === location ? "" : location;

                  setSelectedLocation(next);

                  syncUrlParams({ location: next });

                }}

                className={`filter-pill${

                  selectedLocation === location ? " filter-pill--active" : ""

                }`}

              >

                {location}

              </button>

            ))}

          </div>

        </div>



        <div className="filter-group">

          <span className="filter-group__label">Guests</span>



          <div className="filter-pill filter-pill--select">

            <select

              value={selectedGuests}

              onChange={(event) => {

                setSelectedGuests(event.target.value);

                syncUrlParams({ guests: event.target.value });

              }}

              aria-label="Filter by guests"

            >

              <option value="">Any</option>



              {guestOptions.map((guests) => (

                <option key={guests} value={guests}>

                  {guests}+ Guests

                </option>

              ))}

            </select>

          </div>

        </div>



        <div className="filter-group">

          <span className="filter-group__label">Bedrooms</span>



          <div className="filter-pill filter-pill--select">

            <select

              value={minBedrooms}

              onChange={(event) => setMinBedrooms(event.target.value)}

              aria-label="Filter by bedrooms"

            >

              <option value="">Any</option>



              {bedroomOptions.map((bedrooms) => (

                <option key={bedrooms} value={bedrooms}>

                  {bedrooms}+ Beds

                </option>

              ))}

            </select>

          </div>

        </div>



        <div className="filter-group">

          <span className="filter-group__label">Bathrooms</span>



          <div className="filter-pill filter-pill--select">

            <select

              value={minBathrooms}

              onChange={(event) => setMinBathrooms(event.target.value)}

              aria-label="Filter by bathrooms"

            >

              <option value="">Any</option>



              {bathroomOptions.map((bathrooms) => (

                <option key={bathrooms} value={bathrooms}>

                  {bathrooms}+ Baths

                </option>

              ))}

            </select>

          </div>

        </div>



        <div className="filter-group">

          <span className="filter-group__label">Rating</span>



          <div className="filter-pill filter-pill--select">

            <select

              value={minRating}

              onChange={(event) => setMinRating(event.target.value)}

              aria-label="Filter by rating"

            >

              <option value="">Any</option>

              <option value="4.5">4.5+</option>

              <option value="4.0">4.0+</option>

              <option value="3.5">3.5+</option>

              <option value="3.0">3.0+</option>

            </select>

          </div>

        </div>



        <div className="filter-group filter-group--price">

          <span className="filter-group__label">Max Price</span>



          <div className="filter-pill filter-pill--price">

            <span className="filter-pill__price-value">R{maxPrice}</span>



            <input

              type="range"

              min="0"

              max={maxListingPrice || 5000}

              step="500"

              value={maxPrice}

              onChange={(event) => setMaxPrice(Number(event.target.value))}

              aria-label="Maximum price"

            />

          </div>

        </div>



        {amenityOptions.length > 0 && (

          <div className="filter-group filter-group--amenities">

            <span className="filter-group__label">Amenities</span>



            <div className="filter-pills">

              {amenityOptions.map((amenity) => (

                <button

                  key={amenity}

                  type="button"

                  onClick={() => toggleAmenity(amenity)}

                  className={`filter-pill${

                    selectedAmenities.includes(amenity)

                      ? " filter-pill--active"

                      : ""

                  }`}

                >

                  {amenity}

                </button>

              ))}

            </div>

          </div>

        )}



        {hasActiveFilters && (

          <button

            type="button"

            className="filter-pill filter-pill--clear"

            onClick={clearFilters}

          >

            Clear Filters

          </button>

        )}

      </div>



      {isLoading ? (

        <ListingGridSkeleton count={4} />

      ) : filteredListings.length > 0 ? (

        <ListingGrid listings={filteredListings} />

      ) : (

        <EmptyState

          title="No listings found."

          message="No properties match your search. Try changing your filters."

        />

      )}

    </section>

  );

};



export default LocationPage;


