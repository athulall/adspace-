const Payment = require("../models/Payment");

exports.recordPayment = async (req, res) => {
  const payment = await Payment.create(req.body);
  res.status(201).json(payment);
};

exports.getInvoice = async (req, res) => {
  const payment = await Payment.findOne({ bookingId: req.params.bookingId });
  res.json(payment);
};
