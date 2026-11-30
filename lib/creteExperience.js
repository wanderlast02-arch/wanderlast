function prepareCreteExperience(experience, slug) {
  const result = {
    ...experience,
    facts: experience.facts.filter((fact) => !/commission/i.test(`${fact.label} ${fact.value}`)),
  };

  if (slug !== "balos-falassarna-jeep-safari") return result;

  return {
    ...result,
    description: ["Private 4x4 jeep safari from Kissamos to Balos Lagoon and Falassarna Beach, with pickup and return available on request."],
    duration: "Approximately 7-8 hours",
    rating: null,
    reviewCount: null,
    reviews: [],
    trustText: "Operated by eDay Travel Tours. Availability must be confirmed for the selected date.",
    facts: [],
    highlights: { included: [], notIncluded: [] },
    itinerary: [],
    guide: { ...experience.guide, yearsGuiding: "", happyTravelers: "" },
  };
}

module.exports = { prepareCreteExperience };
