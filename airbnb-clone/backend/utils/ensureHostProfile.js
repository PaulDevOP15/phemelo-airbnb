const { generateHostProfile } = require("./generateHostProfile");

const hasHostProfile = (user) =>
  Boolean(user?.hostProfile && user.hostProfile.joinedDate);

/**
 * Assigns a permanent host profile the first time a host is saved without one.
 * Does nothing if the user is not a host or already has a profile.
 */
const ensureHostProfile = async (user) => {
  if (!user || user.role !== "host" || hasHostProfile(user)) {
    return user;
  }

  user.hostProfile = generateHostProfile(user.createdAt || new Date());
  await user.save();

  return user;
};

const ensureHostProfiles = async (users) => {
  await Promise.all(users.map((user) => ensureHostProfile(user)));

  return users;
};

module.exports = {
  ensureHostProfile,
  ensureHostProfiles,
  hasHostProfile,
};
