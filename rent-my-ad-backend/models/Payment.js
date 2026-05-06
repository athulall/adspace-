const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Booking"
  },
  paymentId: String,
  amount: Number,
  method: String,
  status: String,
  invoiceUrl: String
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);
