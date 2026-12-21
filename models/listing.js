const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({

  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
  },

  image: {
    url: {
      type: String,
      required: true,
    },
    filename: {
      type: String,
      required: true,
    },
  },

  price: {
    type: Number,
    min: 0,
  },

  location: {
    type: String,
  },

  country: {
    type: String,
  },

  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],

  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },

  geometry: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },

    coordinates: {
      type: [Number],
      required: true,
    },
  },

});


// Delete all reviews when listing is deleted
listingSchema.post("findOneAndDelete", async function (listing) {

  if (listing && listing.reviews.length > 0) {

    await Review.deleteMany({
      _id: { $in: listing.reviews },
    });

  }

});

module.exports = mongoose.model("Listing", listingSchema);