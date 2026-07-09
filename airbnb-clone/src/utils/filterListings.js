// Apply search and filter criteria to the listings collection
export const filterListings = (listings, filters) => {
  const {
    searchQuery = "",
    selectedLocation = "",
    selectedGuests = "",
    maxPrice = Infinity,
    minBedrooms = "",
    minBathrooms = "",
    minRating = "",
    selectedAmenities = [],
  } = filters;

  let result = listings;

  const query = searchQuery.trim().toLowerCase();

  if (query) {
    result = result.filter(
      (listing) =>
        listing.title.toLowerCase().includes(query) ||
        listing.location.toLowerCase().includes(query),
    );
  }

  if (selectedLocation) {
    result = result.filter(
      (listing) => listing.location === selectedLocation,
    );
  }

  if (selectedGuests) {
    result = result.filter(
      (listing) => listing.guests >= Number(selectedGuests),
    );
  }

  if (Number.isFinite(maxPrice)) {
    result = result.filter((listing) => listing.price <= maxPrice);
  }

  if (minBedrooms) {
    result = result.filter(
      (listing) => listing.bedrooms >= Number(minBedrooms),
    );
  }

  if (minBathrooms) {
    result = result.filter(
      (listing) => listing.bathrooms >= Number(minBathrooms),
    );
  }

  if (minRating) {
    result = result.filter(
      (listing) => listing.rating >= Number(minRating),
    );
  }

  if (selectedAmenities.length > 0) {
    result = result.filter((listing) => {
      const listingAmenities = (listing.amenities || []).map((item) =>
        item.toLowerCase(),
      );

      return selectedAmenities.every((amenity) =>
        listingAmenities.includes(amenity.toLowerCase()),
      );
    });
  }

  return result;
};

// Build a sorted list of amenities for filter dropdowns
export const getUniqueAmenities = (listings) => {
  const amenitySet = new Set();

  listings.forEach((listing) => {
    (listing.amenities || []).forEach((amenity) => amenitySet.add(amenity));
  });

  return [...amenitySet].sort((a, b) => a.localeCompare(b));
};
