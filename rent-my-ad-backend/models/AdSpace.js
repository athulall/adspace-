const mongoose = require("mongoose");

const adSpaceSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  description: String,
  spaceType: String,
  location: {
    city: String,
    area: String,
    address: String
  },
  price: {
    perDay: Number,
    perWeek: Number,
    perMonth: Number
  },
  images: [String],
  status: { type: String, default: "active" }
}, { timestamps: true });

module.exports = mongoose.model("AdSpace", adSpaceSchema);
