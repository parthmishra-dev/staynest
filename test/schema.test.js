const test = require("node:test");
const assert = require("node:assert/strict");
const { listingSchema, reviewSchema } = require("../schema");

test("accepts a valid listing", () => {
  const { error } = listingSchema.validate({ listing: { title: "Sea-view flat", description: "Bright 2BHK", location: "Chennai", country: "India", price: 2500, image: "" } });
  assert.equal(error, undefined);
});
test("rejects a listing with a negative price", () => {
  const { error } = listingSchema.validate({ listing: { title: "Flat", description: "Nice", location: "Chennai", country: "India", price: -1 } });
  assert.ok(error);
});
test("rejects a listing missing a title", () => {
  const { error } = listingSchema.validate({ listing: { description: "Nice", location: "Chennai", country: "India", price: 1000 } });
  assert.ok(error);
});
test("accepts a valid review", () => {
  const { error } = reviewSchema.validate({ review: { rating: 5, comment: "Great stay" } });
  assert.equal(error, undefined);
});
test("rejects a review rating above 5", () => {
  const { error } = reviewSchema.validate({ review: { rating: 6, comment: "Great stay" } });
  assert.ok(error);
});
