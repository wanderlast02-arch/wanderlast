import Link from "next/link";

const { getCreteLandingSlugs, getStoryblokExperienceCards, sortExperienceCardsForCrete } = require("../../../lib/storyblok/experienceCards");

export default async function GreeceCountryPage() {
  const experiences = await getStoryblokExperienceCards({
    includeSlugs: getCreteLandingSlugs(),
    sortBy: sortExperienceCardsForCrete,
  });

  return (
    <main>
      <section className="relative min-h-[60vh] flex items-end pt-20 pb-16 px-4 overflow-hidden bg-gray-900">
        <img src="/images/figma/destinations/greece.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        <div className="max-w-6xl mx-auto w-full relative z-10 text-white">
          <p className="text-xs uppercase tracking-widest text-white/80 mb-6">Explore Greece</p>
          <h1 className="text-5xl md:text-6xl font-semibold mb-6">Greece</h1>
          <nav aria-label="Breadcrumb" className="text-xs uppercase text-white/80 mb-8"><Link href="/home">Home</Link> / <span aria-current="page">Greece</span></nav>
          <p className="max-w-2xl leading-relaxed">Discover local experiences, island landscapes and places to explore across Greece.</p>
          <a href="#greece-experiences" className="inline-flex mt-8 px-6 py-3 bg-white text-gray-900 rounded-full text-sm font-semibold">Explore experiences</a>
        </div>
      </section>
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-normal text-gray-900 mb-10">Destinations in Greece</h2>
          <Link href="/destinations/greece/crete" className="inline-block group">
            <img src="/images/destinations/crete-hero.jpg" alt="" className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border border-gray-200 group-hover:ring-2 group-hover:ring-green-700" />
            <span className="block text-center font-medium text-gray-900 mt-3">Crete</span>
          </Link>
        </div>
      </section>
      <section id="greece-experiences" className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-between items-baseline gap-4 mb-8">
            <h2 className="text-3xl md:text-5xl font-normal text-gray-900">Explore Crete</h2>
            <Link href="/destinations/greece/crete" className="text-sm font-semibold text-green-700">Discover Crete →</Link>
          </div>
          <p className="text-gray-600 mb-8">Browse published experiences. Availability and prices are confirmed on request.</p>
          {experiences.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {experiences.slice(0, 3).map((exp) => (
                <Link key={exp.slug} href={`/experiences/${exp.slug}`} className="block group rounded-xl overflow-hidden border border-gray-200 bg-white">
                  <img src={exp.image} alt="" className="w-full h-44 object-cover group-hover:brightness-110" />
                  <div className="p-4"><h3 className="font-semibold text-gray-900">{exp.title}</h3><span className="block mt-4 text-sm text-green-700 font-semibold">View experience →</span></div>
                </Link>
              ))}
            </div>
          ) : <p className="text-gray-600">No published Crete experiences are currently available.</p>}
        </div>
      </section>
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-normal text-gray-900 mb-6">Travel tips for Greece</h2>
            <p className="text-gray-700 leading-loose mb-6">Explore the islands and mainland at your own pace. Check pickup locations, dates and availability with the operator before making travel plans.</p>
            <div className="p-6 rounded-xl border border-gray-200 bg-gray-50">
              <h3 className="font-semibold mb-4">General information</h3>
              <p className="text-sm text-gray-700">Currency: Euro (EUR)</p>
              <p className="text-sm text-gray-700 mt-2">Language: Greek</p>
            </div>
          </div>
          <img src="/images/figma/destinations/greece.jpg" alt="View in Greece" className="w-full h-72 sm:h-96 rounded-xl object-cover" loading="lazy" />
        </div>
      </section>
    </main>
  );
}
