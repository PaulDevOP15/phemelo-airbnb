import { getHostInitials } from "./hostAvatar";

// Display helpers for host and review data on listing pages

const PLACEHOLDER_HOST_LABEL = "Hosted by Airbnb Host";

// Resolve the populated owner from API responses
export const getListingOwner = (listing) => {
  if (listing?.owner && typeof listing.owner === "object") {
    return listing.owner;
  }

  if (listing?.host && typeof listing.host === "object") {
    return listing.host;
  }

  return null;
};

// Map owner profile fields into a consistent host display shape
export const getHostDisplay = (listing) => {
  const owner = getListingOwner(listing);

  if (!owner) {
    return null;
  }

  const firstName = owner.firstName?.trim() || "";
  const lastName = owner.lastName?.trim() || "";
  const name = `${firstName} ${lastName}`.trim();

  if (!name) {
    return null;
  }

  const profile = owner.hostProfile;
  const hasProfile = Boolean(profile?.joinedDate);

  return {
    name,
    firstName,
    lastName,
    initials: getHostInitials(firstName, lastName),
    avatarUrl: owner.avatar || null,
    hostingSinceYear: profile?.joinedDate
      ? new Date(profile.joinedDate).getFullYear()
      : null,
    responseRate: profile?.responseRate ?? null,
    responseTime: profile?.responseTime ?? null,
    identityVerified: profile?.identityVerified ?? false,
    isSuperhost: profile?.isSuperhost ?? false,
    languages: Array.isArray(profile?.languages) ? profile.languages : [],
    reviewCount: profile?.hostReviews ?? listing?.reviews ?? 0,
    hasProfile,
  };
};

export const getHostHeaderText = (hostDisplay) => {
  if (hostDisplay?.firstName) {
    return `Hosted by ${hostDisplay.firstName}`;
  }

  return PLACEHOLDER_HOST_LABEL;
};

export const getHostAboutText = (hostDisplay, location = "") => {
  if (!hostDisplay?.name) {
    return "";
  }

  const details = [];

  if (hostDisplay.hostingSinceYear) {
    details.push(`hosting since ${hostDisplay.hostingSinceYear}`);
  }

  if (hostDisplay.languages.length > 0) {
    details.push(`speaks ${hostDisplay.languages.join(", ")}`);
  }

  if (details.length > 0) {
    return `${hostDisplay.name} is your host for this stay${
      location ? ` in ${location}` : ""
    } and ${details.join(", ")}.`;
  }

  return `${hostDisplay.name} is your host for this stay${
    location ? ` in ${location}` : ""
  }.`;
};

// Format review dates for the South African locale
export const formatReviewDate = (dateValue) => {
  if (!dateValue) return "";

  return new Date(dateValue).toLocaleDateString("en-ZA", {
    month: "long",
    year: "numeric",
  });
};

export const getGuestReviews = (listing) => {
  if (Array.isArray(listing?.guestReviews) && listing.guestReviews.length > 0) {
    return listing.guestReviews;
  }

  return [];
};
