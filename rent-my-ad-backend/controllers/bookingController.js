const Booking = require("../models/Booking");

exports.createBooking = async (req, res) => {
  const booking = await Booking.create({
    ...req.body,
    advertiserId: req.user.id
  });
  res.status(201).json(booking);
};

exports.getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ advertiserId: req.user.id })
    .populate("adSpaceId");
  res.json(bookings);
};

exports.getOwnerBookings = async (req, res) => {
  const bookings = await Booking.find({ ownerId: req.user.id })
    .populate("adSpaceId");
  res.json(bookings);
};

exports.updateBookingStatus = async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { bookingStatus: req.body.status },
    { new: true }
  );
  res.json(booking);
};
