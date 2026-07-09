// Client-side favourites stored in localStorage (no backend persistence)

const FAVOURITES_KEY = "airbnb_favourites";

export const getFavourites = () => {
  try {
    const stored = localStorage.getItem(FAVOURITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const isFavourite = (listingId) =>
  getFavourites().includes(listingId);

// Toggle favourite listings and return the new saved state
export const toggleFavourite = (listingId) => {
  const favourites = getFavourites();
  const isCurrentlyFavourite = favourites.includes(listingId);

  const updated = isCurrentlyFavourite
    ? favourites.filter((id) => id !== listingId)
    : [...favourites, listingId];

  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(updated));

  return !isCurrentlyFavourite;
};
