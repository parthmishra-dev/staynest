const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");

const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

const listingController = require("../controllers/listings.js");

const multer = require("multer");
const { storage } = require("../cloudconfig.js");

const upload = multer({ storage });


// ==========================
// SEARCH ROUTE
// ==========================

router.get("/search", wrapAsync(listingController.searchListings));


// ==========================
// INDEX + CREATE
// ==========================

router.route("/")
.get(wrapAsync(listingController.index))
.post(
isLoggedIn,
upload.single("listing[image]"),
validateListing,
wrapAsync(listingController.createListing)
);


// ==========================
// NEW LISTING
// ==========================

router.get("/new", isLoggedIn, listingController.renderNewForm);


// ==========================
// SHOW / UPDATE / DELETE
// ==========================

router.route("/:id")

.get(wrapAsync(listingController.showListings))

.put(
isLoggedIn,
isOwner,
upload.single("listing[image]"),
validateListing,
wrapAsync(listingController.updateListing)
)

.delete(
isLoggedIn,
isOwner,
wrapAsync(listingController.deleteListing)
);


// ==========================
// EDIT FORM
// ==========================

router.get(
"/:id/edit",
isLoggedIn,
isOwner,
wrapAsync(listingController.renderEditForm)
);


module.exports = router;