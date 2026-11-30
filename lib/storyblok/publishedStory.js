async function getPublishedStory(slugPath) {
  const token = process.env.NEXT_PUBLIC_STORYBLOK_API_TOKEN;
  if (!token) throw new Error("Missing published Storyblok token");

  const params = new URLSearchParams({ version: "published", token });
  const response = await fetch(`https://api.storyblok.com/v1/cdn/stories/${slugPath}?${params}`, {
    next: { revalidate: 60 },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Storyblok story fetch failed: ${response.status}`);
  const data = await response.json();
  if (!data.story) throw new Error("Invalid Storyblok story response");
  return data.story;
}

module.exports = { getPublishedStory };
