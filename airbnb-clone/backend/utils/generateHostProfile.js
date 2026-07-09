const RESPONSE_TIMES = [
  "Within an hour",
  "Within a few hours",
  "Within a day",
];

const LANGUAGE_OPTIONS = [
  "English",
  "Afrikaans",
  "Xitsonga",
  "Zulu",
  "Sesotho",
  "French",
  "Portuguese",
];

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pickRandomLanguages = () => {
  const count = randomInt(1, Math.min(3, LANGUAGE_OPTIONS.length));
  const shuffled = [...LANGUAGE_OPTIONS].sort(() => Math.random() - 0.5);

  return shuffled.slice(0, count);
};

/**
 * Generates a one-time Airbnb-style host profile.
 * @param {Date|string} joinedDate - Typically the user's account creation date.
 */
const generateHostProfile = (joinedDate = new Date()) => ({
  joinedDate: new Date(joinedDate),
  hostReviews: randomInt(8, 120),
  isSuperhost: Math.random() < 0.3,
  identityVerified: true,
  responseRate: randomInt(92, 100),
  responseTime: RESPONSE_TIMES[randomInt(0, RESPONSE_TIMES.length - 1)],
  languages: pickRandomLanguages(),
});

module.exports = {
  generateHostProfile,
  RESPONSE_TIMES,
  LANGUAGE_OPTIONS,
};
