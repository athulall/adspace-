const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  recordPayment,
  getInvoice
} = require("../controllers/paymentController");

const router = express.Router();

router.post("/", protect, recordPayment);
router.get("/invoice/:bookingId", protect, getInvoice);

module.exports = router;
