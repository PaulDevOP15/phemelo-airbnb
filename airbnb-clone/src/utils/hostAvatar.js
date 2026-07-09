const AVATAR_COLORS = ["#222222", "#ff385c", "#e07912", "#008489", "#914669"];

// Generate initials-based avatar fallbacks when no photo is uploaded
export const getHostInitials = (firstName = "", lastName = "") => {
  const first = firstName.trim().charAt(0);
  const last = lastName.trim().charAt(0);
  const initials = `${first}${last}`.toUpperCase();

  return initials || "?";
};

export const getAvatarColor = (seed = "") => {
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = seed.charCodeAt(index) + ((hash << 5) - hash);
  }

  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};
