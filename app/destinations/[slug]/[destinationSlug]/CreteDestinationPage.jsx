import Link from "next/link";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import styles from "../../../destination/[countrySlug]/[destinationSlug]/BangkokCityPage.module.css";

const { getCreteLandingSlugs, getStoryblokExperienceCards, sortExperienceCardsForCrete } = require("../../../../lib/storyblok/experienceCards");

export const metadata = {
  title: "Things to do in Crete | Wanderlast",
  description: "Explore experiences and travel information for Crete, Greece.",
};

export default async function CreteDestinationPage() {
  const experiences = await getStoryblokExperienceCards({
    includeSlugs: getCreteLandingSlugs(),
    sortBy: sortExperienceCardsForCrete,
  });

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <img className={styles.heroImage} src="/images/destinations/crete-hero.jpg" alt="" />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>GREECE · DESTINATION GUIDE</p>
          <h1>Things to do in Crete</h1>
          <p className={styles.heroDescription}>Discover coastal journeys, local landscapes and experiences across the island.</p>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/home">Home</Link><span>›</span><Link href="/destinations/greece">Greece</Link><span>›</span><span aria-current="page">Crete</span>
          </nav>
        </div>
      </section>
      <section className={styles.section} id="experiences">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.kicker}>MAKE THE MOST OF YOUR STAY</p><h2>Experiences in Crete</h2><p className={styles.headingDescription}>Availability and prices are confirmed on request.</p></div>
          </div>
          {experiences.length ? (
            <div className={styles.experienceGrid}>
              {experiences.map((item) => (
                <article className={styles.experienceCard} key={item.slug}>
                  <Link href={`/experiences/${item.slug}`} className={styles.experiencePhoto} aria-label={`View ${item.title}`}>
                    <img src={item.image} alt="" />
                  </Link>
                  <div className={styles.experienceBody}>
                    <div className={styles.cardMeta}><span><FiMapPin aria-hidden="true" /> {item.location || "Crete"}</span></div>
                    <Link href={`/experiences/${item.slug}`} className={styles.cardTitle}>{item.title}</Link>
                    <div className={styles.cardFooter}><span>Availability on request</span><Link href={`/experiences/${item.slug}`}>View experience <FiArrowRight aria-hidden="true" /></Link></div>
                  </div>
                </article>
              ))}
            </div>
          ) : <p>No published Crete experiences are currently available.</p>}
        </div>
      </section>
      <section className={styles.featureSection}>
        <div className={styles.container}>
          <div className={styles.featureIntro}>
            <div><p className={styles.kicker}>EXPLORE THE ISLAND</p><h2>Discover Crete</h2><p>From coastal towns to mountain landscapes, explore a different side of Greece.</p></div>
            <a href="#experiences" className={styles.outlineLink}>Explore experiences <FiArrowRight aria-hidden="true" /></a>
          </div>
          <div className={styles.highlightGrid}>
            {experiences.slice(0, 4).map((item, index) => (
              <Link href={`/experiences/${item.slug}`} className={styles.highlightCard} key={item.slug}>
                <img src={item.image} alt="" /><span className={styles.highlightShade} />
                <span className={styles.highlightIndex}>0{index + 1}</span>
                <span className={styles.highlightText}><strong>{item.title}</strong><small>{item.location || "Crete"}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.softSection}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}><div><p className={styles.kicker}>GET TO KNOW THE ISLAND</p><h2>Travel basics</h2><p className={styles.headingDescription}>Practical information for planning a trip to Crete.</p></div></div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              ["Getting around", "Check departure points and pickup arrangements for each experience."],
              ["Currency and language", "Crete is in Greece, where the currency is the euro and the language is Greek."],
              ["Before you go", "Confirm the date, group size and any inclusions directly with the operator."],
            ].map(([title, text]) => <article key={title} className="bg-white border border-gray-200 rounded-xl p-6"><h3 className="font-semibold mb-2">{title}</h3><p className="text-sm text-gray-600 leading-relaxed">{text}</p></article>)}
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}><div><p className={styles.kicker}>GOOD TO KNOW</p><h2>Questions about Crete experiences</h2></div></div>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {[
              ["How do I check availability?", "Open an experience and email us your preferred date and group size. Availability must be confirmed with the operator."],
              ["Does an inquiry make a booking?", "No. An inquiry does not make a reservation or take payment."],
              ["Where do experiences start?", "Departure and pickup details vary. Confirm the location before making plans."],
            ].map(([question, answer]) => <details key={question} className="py-5"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-4 text-sm text-gray-600">{answer}</p></details>)}
          </div>
        </div>
      </section>
    </main>
  );
}
