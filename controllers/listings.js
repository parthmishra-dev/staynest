const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const mapToken = process.env.MAP_TOKEN;

const geocodingClient = mbxGeocoding({
  accessToken: mapToken
});


// ==========================
// SEARCH LISTINGS
// ==========================

module.exports.searchListings = async (req, res) => {

  const { location } = req.query;

  if (!location) {
    return res.redirect("/listings");
  }

  const listings = await Listing.find({
    location: { $regex: location, $options: "i" }
  });

if(listings.length === 0){
  req.flash("error","No listings found for that location");
  return res.redirect("/listings");
}

res.render("listings/index", { allListings: listings });

};



// ==========================
// INDEX
// ==========================

module.exports.index = async (req, res) => {

  const allListings = await Listing.find();

  res.render("listings/index", { allListings });

};



// ==========================
// NEW FORM
// ==========================

module.exports.renderNewForm = (req, res) => {

  res.render("listings/new");

};



// ==========================
// SHOW LISTING
// ==========================

module.exports.showListings = async (req, res) => {

  const listing = await Listing.findById(req.params.id)
    .populate({
      path: "reviews",
      populate: { path: "author" }
    })
    .populate("owner");

  if (!listing) {
    req.flash("error", "Listing Does Not Exist!");
    return res.redirect("/listings");
  }

res.render("listings/show", { 
  listing,
  mapToken: process.env.MAP_TOKEN
});

};



// ==========================
// CREATE LISTING
// ==========================

module.exports.createListing = async (req, res) => {

  const response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1
    })
    .send();

  const newListing = new Listing(req.body.listing);

  newListing.owner = req.user._id;

  if (req.file) {
    newListing.image = {
      url: req.file.path,
      filename: req.file.filename
    };
  }

  if (response.body.features.length > 0) {
    newListing.geometry = response.body.features[0].geometry;
  }

  await newListing.save();

  req.flash("success", "New Listing Created!");

  res.redirect("/listings");

};



// ==========================
// EDIT FORM
// ==========================

module.exports.renderEditForm = async (req, res) => {

  const listing = await Listing.findById(req.params.id);

  if (!listing) {
    req.flash("error", "Listing Does Not Exist!");
    return res.redirect("/listings");
  }

  let originalImageUrl = listing.image.url;

  let resizedImageUrl = originalImageUrl.replace(
    "/upload/",
    "/upload/w_100,h_100,c_fill,q_15,f_auto/"
  );

  res.render("listings/edit", {
    listing,
    resizedImageUrl
  });

};



// ==========================
// UPDATE LISTING
// ==========================

module.exports.updateListing = async (req, res) => {

  const { id } = req.params;

  let listing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.listing },
    { new: true }
  );

  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }

  if (req.body.listing.location || req.body.listing.country) {

    const response = await geocodingClient
      .forwardGeocode({
        query: `${listing.location}, ${listing.country}`,
        limit: 1
      })
      .send();

    if (response.body.features.length > 0) {
      listing.geometry = response.body.features[0].geometry;
    }

  }

  if (req.file) {

    listing.image = {
      url: req.file.path,
      filename: req.file.filename
    };

  }

  await listing.save();

  req.flash("success", "Listing Updated!");

  res.redirect(`/listings/${listing._id}`);

};



// ==========================
// DELETE LISTING
// ==========================

module.exports.deleteListing = async (req, res) => {

  const deletedListing = await Listing.findByIdAndDelete(req.params.id);

  if (!deletedListing) {
    req.flash("error", "Listing Does Not Exist!");
    return res.redirect("/listings");
  }

  req.flash("success", "Listing Deleted!");

  res.redirect("/listings");

};