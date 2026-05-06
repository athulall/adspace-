import API from "./axios";

export const createBooking = (data) =>
  API.post("/bookings", data);

export const myBookings = () =>
  API.get("/bookings/my");
