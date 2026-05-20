/**
 * Booking API — connects React frontend to Express backend
 */

import API from "./axiosInstance";

/** Create a new booking */
export const createBooking = async (bookingData) => {
  const { data } = await API.post("/bookings/create", bookingData);
  return data;
};

/** Get student's own bookings */
export const getMyBookings = async () => {
  const { data } = await API.get("/bookings/my");
  return data;
};

/** Get owner's booking requests */
export const getOwnerBookings = async () => {
  const { data } = await API.get("/bookings/owner");
  return data;
};

/** Get single booking */
export const getBookingById = async (id) => {
  const { data } = await API.get(`/bookings/${id}`);
  return data;
};

/** Cancel a booking (student) */
export const cancelBooking = async (id) => {
  const { data } = await API.put(`/bookings/cancel/${id}`);
  return data;
};

/** Update booking status (owner) */
export const updateBookingStatus = async (id, status) => {
  const { data } = await API.put(`/bookings/status/${id}`, { status });
  return data;
};
