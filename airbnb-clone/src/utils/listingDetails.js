// Listing detail helpers — review categories, house rules, and meet-host data

export const REVIEW_CATEGORY_LABELS = {
  cleanliness: "Cleanliness",
  communication: "Communication",
  checkIn: "Check-in",
  accuracy: "Accuracy",
  location: "Location",
  value: "Value",
};

const CATEGORY_KEYS = Object.keys(REVIEW_CATEGORY_LABELS);

const buildFallbackCategories = (overallRating) => {
  const base = overallRating || 4.8;
  const offsets = [0.04, -0.02, 0.06, -0.01, -0.04, 0.02];

  return CATEGORY_KEYS.reduce((categories, key, index) => {
    const value = Math.max(4.6, Math.min(5, base + offsets[index]));

    categories[key] = Math.round(value * 10) / 10;
    return categories;
  }, {});
};

// Return stored categories or derive fallbacks for older listings
export const getReviewCategories = (listing) => {
  const stored = listing?.reviewCategories;

  if (stored && CATEGORY_KEYS.some((key) => stored[key] != null)) {
    return stored;
  }

  if (!listing?.rating) {
    return null;
  }

  return buildFallbackCategories(listing.rating);
};

export const getHouseRules = (listing) => {
  if (Array.isArray(listing?.houseRules) && listing.houseRules.length > 0) {
    return listing.houseRules;
  }

  if (!listing) {
    return [];
  }

  return [
    "Check-in after 3:00 PM",
    "Checkout before 11:00 AM",
    `${listing.guests} guests maximum`,
    "No smoking",
    "No parties or events",
  ];
};

export const getMeetHostDisplay = (listing, hostDisplay) => {
  const listingHost = listing?.listingHost;

  if (listingHost?.name) {
    const firstName = listingHost.name.split(" ")[0];

    return {
      name: listingHost.name,
      firstName,
      avatarUrl: listingHost.avatar || null,
      initials: `${firstName.charAt(0)}${listingHost.name.split(" ").slice(-1)[0]?.charAt(0) || ""}`.toUpperCase(),
      hostingSinceYear: listingHost.hostingSinceYear,
      bio: listingHost.biography,
      languages: listingHost.languages || [],
    };
  }

  if (hostDisplay?.name) {
    return {
      name: hostDisplay.name,
      firstName: hostDisplay.firstName,
      avatarUrl: hostDisplay.avatarUrl || null,
      initials: hostDisplay.initials,
      hostingSinceYear: hostDisplay.hostingSinceYear,
      bio: null,
      languages: hostDisplay.languages || [],
    };
  }

  return null;
};

export const getRatingBarWidth = (score) => `${(score / 5) * 100}%`;
