const Review = require("../models/Review");

exports.addReview = async (req, res) => {
  const review = await Review.create({
    ...req.body,
    advertiserId: req.user.id
  });
  res.status(201).json(review);
};

exports.getReviews = async (req, res) => {
  const reviews = await Review.find({ adSpaceId: req.params.spaceId });
  res.json(reviews);
};
