const { generateHostProfile, LANGUAGE_OPTIONS } = require("./generateHostProfile");

// Generates realistic listing content at creation time
// (reviews, host profile snapshot, house rules, rating categories)

const REVIEWER_FIRST_NAMES = [
  "Thandi",
  "Michael",
  "Lerato",
  "James",
  "Aisha",
  "Daniel",
  "Nomsa",
  "Pieter",
  "Zanele",
  "David",
  "Fatima",
  "Sipho",
  "Emma",
  "Kagiso",
  "Sarah",
];

const REVIEWER_LAST_INITIALS = [
  "M",
  "K",
  "N",
  "B",
  "P",
  "S",
  "D",
  "L",
  "R",
  "T",
  "A",
  "J",
];

const REVIEW_COMMENTS = [
  "Beautiful stay with everything we needed. The space was clean, comfortable, and exactly as described.",
  "Great location and smooth check-in. Would happily book again for a weekend getaway.",
  "Lovely property with thoughtful touches. Host communication was excellent throughout our stay.",
  "Spacious, bright, and well equipped. Perfect for our family trip.",
  "One of the best stays we have had. Highly recommended.",
  "Comfortable beds, great amenities, and a peaceful atmosphere. We loved it.",
  "The photos do not do this place justice — even better in person.",
  "Walkable neighborhood with plenty to do nearby. Felt safe and welcome.",
  "Kitchen was well stocked and the WiFi was reliable for remote work.",
  "Host was responsive and check-in instructions were crystal clear.",
  "Would definitely return. Ideal base for exploring the area.",
  "Immaculate cleanliness and attention to detail throughout the home.",
];

const MEET_HOST_BIOS = [
  "enjoys travelling, architecture, good coffee and meeting guests from around the world.",
  "loves exploring local culture, design and sharing hidden gems with visitors.",
  "is passionate about hospitality, neighbourhood walks and recommending great restaurants.",
  "enjoys photography, weekend markets and making every guest feel at home.",
  "loves meeting people from different backgrounds and helping them discover the area.",
  "enjoys gardening, reading and creating a calm, welcoming space for travellers.",
];

const HOUSE_RULES_POOL = [
  "Self check-in",
  "No smoking",
  "No parties or events",
  "Pets allowed",
  "No pets",
  "Quiet hours after 10:00 PM",
  "Children welcome",
  "No commercial photography",
  "No unregistered guests",
];

const REVIEW_CATEGORY_KEYS = [
  "cleanliness",
  "communication",
  "checkIn",
  "accuracy",
  "location",
  "value",
];

const REVIEW_CATEGORY_LABELS = {
  cleanliness: "Cleanliness",
  communication: "Communication",
  checkIn: "Check-in",
  accuracy: "Accuracy",
  location: "Location",
  value: "Value",
};

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pickRandom = (items) => items[randomInt(0, items.length - 1)];

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);

const randomCategoryRating = (baseRating) => {
  const variance = Math.random() * 0.3 - 0.15;
  const value = Math.max(4.6, Math.min(5, baseRating + variance));

  return Math.round(value * 10) / 10;
};

const generateReviewCategories = (overallRating = 4.8) => {
  const base = overallRating > 0 ? overallRating : randomCategoryRating(4.85);
  const categories = {};

  REVIEW_CATEGORY_KEYS.forEach((key) => {
    categories[key] = randomCategoryRating(base);
  });

  return categories;
};

const generateHouseRules = () => {
  const count = randomInt(4, 6);
  const petsAllowed = Math.random() < 0.35;
  const filteredPool = HOUSE_RULES_POOL.filter((rule) => {
    if (rule === "Pets allowed") {
      return petsAllowed;
    }

    if (rule === "No pets") {
      return !petsAllowed;
    }

    return true;
  });

  const selected = shuffle(filteredPool).slice(0, count);

  return selected;
};

const generateListingLanguages = () => {
  const count = randomInt(2, Math.min(4, LANGUAGE_OPTIONS.length));

  return shuffle(LANGUAGE_OPTIONS).slice(0, count);
};

const generateMeetHostBio = () => pickRandom(MEET_HOST_BIOS);

const buildAvatarUrl = (seed) =>
  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(seed)}&backgroundColor=ff385c,222222&fontFamily=Arial`;

const randomPastDate = () => {
  const now = new Date();
  const daysAgo = randomInt(14, 730);
  const date = new Date(now);
  date.setDate(date.getDate() - daysAgo);

  return date;
};

const generateGuestReviews = (listingTitle) => {
  const count = randomInt(3, 12);
  const usedNames = new Set();
  const reviews = [];

  for (let index = 0; index < count; index += 1) {
    let reviewerName;

    do {
      const firstName = pickRandom(REVIEWER_FIRST_NAMES);
      const lastInitial = pickRandom(REVIEWER_LAST_INITIALS);
      reviewerName = `${firstName} ${lastInitial}.`;
    } while (usedNames.has(reviewerName));

    usedNames.add(reviewerName);

    const rating =
      Math.random() < 0.85 ? randomInt(4, 5) : randomInt(3, 4);

    reviews.push({
      reviewerName,
      avatar: buildAvatarUrl(reviewerName),
      rating,
      date: randomPastDate(),
      comment: pickRandom(REVIEW_COMMENTS).replace(
        "this place",
        listingTitle || "this place",
      ),
    });
  }

  reviews.sort((a, b) => new Date(b.date) - new Date(a.date));

  return reviews;
};

const calculateRatingSummary = (guestReviews) => {
  if (!guestReviews.length) {
    return { rating: 0, reviewCount: 0 };
  }

  const total = guestReviews.reduce((sum, review) => sum + review.rating, 0);
  const rating = Math.round((total / guestReviews.length) * 10) / 10;

  return {
    rating,
    reviewCount: guestReviews.length,
  };
};

const buildListingHost = (user, listingReviewCount) => {
  const profile =
    user.hostProfile || generateHostProfile(user.createdAt || new Date());

  const joinedDate = profile.joinedDate || user.createdAt || new Date();
  const hostingSinceYear = new Date(joinedDate).getFullYear();
  const name = `${user.firstName} ${user.lastName}`.trim();

  return {
    name,
    avatar: buildAvatarUrl(name),
    biography: generateMeetHostBio(),
    hostingSinceYear,
    responseRate: profile.responseRate,
    responseTime: profile.responseTime,
    identityVerified: profile.identityVerified,
    isSuperhost: profile.isSuperhost,
    languages: generateListingLanguages(),
    reviewCount: listingReviewCount ?? profile.hostReviews,
  };
};

module.exports = {
  buildListingHost,
  generateGuestReviews,
  calculateRatingSummary,
  generateReviewCategories,
  generateHouseRules,
  buildAvatarUrl,
  REVIEW_CATEGORY_LABELS,
};
