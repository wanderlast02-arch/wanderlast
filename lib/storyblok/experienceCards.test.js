const test = require("node:test");
const assert = require("node:assert/strict");
const { getStoryblokExperienceCards } = require("./experienceCards");

test("experience cards use published content without inventing prices or ratings", async () => {
  const originalFetch = global.fetch;
  const originalToken = process.env.STORYBLOK_API_TOKEN;
  process.env.STORYBLOK_API_TOKEN = "test-token";
  global.fetch = async (url) => {
    assert.equal(new URL(url).searchParams.get("version"), "published");
    return new Response(JSON.stringify({
      stories: [
        { slug: "one", content: { component: "experience", title: "One", price_display: "31 EUR", rating: 5, reviews_count: 0 } },
        { slug: "two", content: { component: "experience", title: "Two", rating: "", reviews_count: "" } },
        { slug: "three", content: { component: "experience", title: "Three", rating: 4.5, reviews_count: 2 } },
      ],
    }), { status: 200 });
  };
  try {
    const cards = await getStoryblokExperienceCards({ startsWith: ["experiences/"] });
    assert.equal(cards[0].priceDisplay, "31 EUR");
    assert.equal(cards[0].rating, null);
    assert.equal(cards[1].priceDisplay, "");
    assert.equal(cards[1].rating, null);
    assert.equal(cards[2].rating, 4.5);
    assert.equal(cards[2].ratingCount, 2);
  } finally {
    global.fetch = originalFetch;
    if (originalToken === undefined) delete process.env.STORYBLOK_API_TOKEN;
    else process.env.STORYBLOK_API_TOKEN = originalToken;
  }
});

test("experience card fetch errors are not mistaken for an empty catalogue", async () => {
  const originalFetch = global.fetch;
  const originalToken = process.env.STORYBLOK_API_TOKEN;
  process.env.STORYBLOK_API_TOKEN = "test-token";
  global.fetch = async () => new Response(null, { status: 503 });
  try {
    await assert.rejects(getStoryblokExperienceCards({ startsWith: ["experiences/"] }), /503/);
  } finally {
    global.fetch = originalFetch;
    if (originalToken === undefined) delete process.env.STORYBLOK_API_TOKEN;
    else process.env.STORYBLOK_API_TOKEN = originalToken;
  }
});

test("experience cards include stories beyond the first page", async () => {
  const originalFetch = global.fetch;
  const originalToken = process.env.STORYBLOK_API_TOKEN;
  process.env.STORYBLOK_API_TOKEN = "test-token";
  global.fetch = async (url) => {
    const page = new URL(url).searchParams.get("page");
    const stories = page === "1"
      ? Array.from({ length: 100 }, (_, i) => ({ slug: `item-${i}`, content: { component: "experience", title: `Item ${i}` } }))
      : [{ slug: "last", content: { component: "experience", title: "Last" } }];
    return new Response(JSON.stringify({ stories }), { status: 200 });
  };
  try {
    const cards = await getStoryblokExperienceCards({ startsWith: ["experiences/"] });
    assert.equal(cards.length, 101);
    assert.equal(cards[100].slug, "last");
  } finally {
    global.fetch = originalFetch;
    if (originalToken === undefined) delete process.env.STORYBLOK_API_TOKEN;
    else process.env.STORYBLOK_API_TOKEN = originalToken;
  }
});
