const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  addReview,
  getReviews
} = require("../controllers/reviewController");

const router = express.Router();

router.post("/", protect, addReview);
router.get("/:spaceId", getReviews);

module.exports = router;
