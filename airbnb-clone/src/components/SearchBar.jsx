import { useState, useEffect, useCallback } from "react";

import { useNavigate, useLocation } from "react-router-dom";

import { FaSearch, FaChevronDown } from "react-icons/fa";

import { getAccommodations } from "../services/accommodationService";

import "./SearchBar.css";

// Global search bar — live search redirects to the locations page
const SearchBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [listings, setListings] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGuests, setSelectedGuests] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [syncedSearch, setSyncedSearch] = useState("");

  const urlParams = new URLSearchParams(location.search);
  const urlQuery = urlParams.get("q") || "";
  const urlGuests = urlParams.get("guests") || "";

  // Keep inputs aligned when the URL changes via navigation
  if (location.search !== syncedSearch) {
    setSyncedSearch(location.search);
    setSearchQuery(urlQuery);
    setSelectedGuests(urlGuests);
  }

  // Load guest count options for the filter dropdown
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const data = await getAccommodations();
        setListings(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchListings();
  }, []);

  const guestOptions = [
    ...new Set(listings.map((listing) => listing.guests)),
  ].sort((a, b) => a - b);

  const navigateToResults = useCallback(
    (query, guests) => {
      const params = new URLSearchParams();

      if (query.trim()) {
        params.set("q", query.trim());
      }

      if (guests) {
        params.set("guests", guests);
      }

      const queryString = params.toString();
      navigate(queryString ? `/locations?${queryString}` : "/locations");
    },
    [navigate],
  );

  // Debounced live search while the user is on /locations
  useEffect(() => {
    if (location.pathname !== "/locations") {
      return undefined;
    }

    const timer = setTimeout(() => {
      navigateToResults(searchQuery, selectedGuests);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedGuests, location.pathname, navigateToResults]);

  const handleSearch = () => {
    navigateToResults(searchQuery, selectedGuests);
  };

  const handleQueryChange = (value) => {
    setSearchQuery(value);

    if (!location.pathname.startsWith("/locations")) {
      const params = new URLSearchParams();
      if (value.trim()) params.set("q", value.trim());
      if (selectedGuests) params.set("guests", selectedGuests);
      const queryString = params.toString();
      navigate(queryString ? `/locations?${queryString}` : "/locations");
    }
  };

  return (
    <div className="search-bar">
      <div className="search-item search-item--query">
        <span className="label">Search</span>

        <input
          type="search"
          className="search-item__input"
          placeholder="Title or location"
          value={searchQuery}
          onChange={(event) => handleQueryChange(event.target.value)}
          aria-label="Search by title or location"
        />
      </div>

      <div className="divider"></div>

      <div className="search-item">
        <span className="label">Check in</span>
        <input
          type="date"
          className="date-input"
          value={checkIn}
          onChange={(event) => setCheckIn(event.target.value)}
          aria-label="Check in date"
        />
      </div>

      <div className="divider"></div>

      <div className="search-item">
        <span className="label">Check out</span>
        <input
          type="date"
          className="date-input"
          value={checkOut}
          onChange={(event) => setCheckOut(event.target.value)}
          aria-label="Check out date"
        />
      </div>

      <div className="divider"></div>

      <div className="search-item">
        <span className="label">Guests</span>

        <div className="select-wrapper">
          <select
            value={selectedGuests}
            onChange={(event) => setSelectedGuests(event.target.value)}
            aria-label="Number of guests"
          >
            <option value="">Any Guests</option>

            {guestOptions.map((guest) => (
              <option key={guest} value={guest}>
                {guest} Guests
              </option>
            ))}
          </select>

          <FaChevronDown className="dropdown-icon" aria-hidden="true" />
        </div>
      </div>

      <button
        type="button"
        className="search-btn"
        onClick={handleSearch}
        aria-label="Search listings"
      >
        <FaSearch aria-hidden="true" />
      </button>
    </div>
  );
};

export default SearchBar;
