// Booking date helpers used by the reservation flow

export const getTodayString = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today.toISOString().split("T")[0];
};

// Calculate the number of nights between check-in and check-out
export const calculateNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) {
    return 0;
  }

  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const differenceMs = end.getTime() - start.getTime();
  const nights = differenceMs / (1000 * 60 * 60 * 24);

  return nights > 0 ? nights : 0;
};

// Validate booking dates before submission
export const validateBookingDates = (checkIn, checkOut) => {
  const today = getTodayString();

  if (!checkIn || !checkOut) {
    return { valid: false, message: "Please select check-in and check-out dates." };
  }

  if (checkIn < today) {
    return { valid: false, message: "Check-in cannot be in the past." };
  }

  if (checkOut <= checkIn) {
    return {
      valid: false,
      message: "Check-out must be after check-in.",
    };
  }

  const nights = calculateNights(checkIn, checkOut);

  if (nights < 1) {
    return { valid: false, message: "Stay must be at least 1 night." };
  }

  return { valid: true, nights, message: "" };
};
