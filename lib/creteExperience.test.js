const test = require("node:test");
const assert = require("node:assert/strict");
const { prepareCreteExperience } = require("./creteExperience");

test("Crete experience content excludes commission without mutating the source", () => {
  const source = { facts: [{ label: "Duration", value: "Full day" }, { label: "Commission", value: "15%" }], guide: {} };
  const result = prepareCreteExperience(source, "menies-diktinna-jeep-safari");
  assert.deepEqual(result.facts, [{ label: "Duration", value: "Full day" }]);
  assert.equal(source.facts.length, 2);
});

test("Balos/Falassarna does not expose outdated operator details or unverified reviews", () => {
  const source = {
    facts: [{ label: "Operating days", value: "Tuesday" }],
    guide: { name: "eDay", yearsGuiding: "operator", happyTravelers: "Tuesday" },
    description: ["Old description"], duration: "8-9 hours", rating: 5, reviewCount: 9,
    reviews: [{ text: "Old review" }], trustText: "Old schedule",
    highlights: { included: ["Wine tasting"], notIncluded: [] }, itinerary: [{ time: "07:30" }],
  };
  const result = prepareCreteExperience(source, "balos-falassarna-jeep-safari");
  assert.equal(result.duration, "Approximately 7-8 hours");
  assert.deepEqual(result.facts, []);
  assert.deepEqual(result.highlights.included, []);
  assert.deepEqual(result.itinerary, []);
  assert.deepEqual(result.reviews, []);
  assert.equal(result.rating, null);
  assert.equal(result.guide.happyTravelers, "");
  assert.equal(source.itinerary.length, 1);
});
