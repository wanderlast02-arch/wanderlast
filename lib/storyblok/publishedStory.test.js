const test = require("node:test");
const assert = require("node:assert/strict");
const { getPublishedStory } = require("./publishedStory");

test("requests published stories and preserves missing-story behavior", async () => {
  const originalFetch = global.fetch;
  const originalToken = process.env.NEXT_PUBLIC_STORYBLOK_API_TOKEN;
  process.env.NEXT_PUBLIC_STORYBLOK_API_TOKEN = "public-test-token";
  try {
    global.fetch = async (url) => {
      assert.equal(new URL(url).searchParams.get("version"), "published");
      return new Response(JSON.stringify({ story: { name: "Published story" } }));
    };
    assert.deepEqual(await getPublishedStory("example"), { name: "Published story" });
    global.fetch = async () => new Response(null, { status: 404 });
    assert.equal(await getPublishedStory("missing"), null);
    global.fetch = async () => new Response(null, { status: 503 });
    await assert.rejects(getPublishedStory("example"), /503/);
    global.fetch = async () => new Response("{}");
    await assert.rejects(getPublishedStory("example"), /Invalid Storyblok story response/);
  } finally {
    global.fetch = originalFetch;
    if (originalToken === undefined) delete process.env.NEXT_PUBLIC_STORYBLOK_API_TOKEN;
    else process.env.NEXT_PUBLIC_STORYBLOK_API_TOKEN = originalToken;
  }
});
