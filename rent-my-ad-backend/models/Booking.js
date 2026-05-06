const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  adSpaceId: { type: mongoose.Schema.Types.ObjectId, ref: "AdSpace" },
  advertiserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  startDate: Date,
  endDate: Date,
  totalAmount: Number,
  paymentStatus: { type: String, default: "pending" },
  bookingStatus: { type: String, default: "requested" }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
