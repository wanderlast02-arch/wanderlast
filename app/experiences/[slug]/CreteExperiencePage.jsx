import Link from "next/link";
import { FiCheck, FiClock, FiMapPin, FiUsers } from "react-icons/fi";
import styles from "../ayutthaya-by-land-and-river/page.module.css";

function Intro({ experience, mobile = false }) {
  const Heading = mobile ? "div" : "h1";
  return (
    <>
      {experience.location && <p className={styles.location}>{experience.location}</p>}
      <Heading className={mobile ? styles.mobileTitle : undefined} role={mobile ? "heading" : undefined} aria-level={mobile ? 1 : undefined}>{experience.title}</Heading>
      {experience.description[0] && <p className={styles.description}>{experience.description[0]}</p>}
    </>
  );
}

export default function CreteExperiencePage({ experience }) {
  const extraImages = experience.images.filter((image) => image && image !== experience.image).slice(0, 2);
  const inquiryUrl = `mailto:wanderlast02@gmail.com?subject=${encodeURIComponent(`Availability inquiry: ${experience.title}`)}&body=${encodeURIComponent("Preferred date:\nNumber of travelers:\n\nAdditional questions:")}`;
  const facts = [
    experience.duration && { label: "Duration", value: experience.duration, icon: FiClock },
    experience.location && { label: "Location", value: experience.location, icon: FiMapPin },
    experience.type && { label: "Experience", value: experience.type, icon: FiUsers },
  ].filter(Boolean);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/home">Home</Link><span aria-hidden="true">›</span>
          <Link href="/destinations/greece">Greece</Link><span aria-hidden="true">›</span>
          <Link href="/destinations/greece/crete">Crete</Link><span aria-hidden="true">›</span>
          <span aria-current="page">{experience.title}</span>
        </nav>
        <section className={styles.hero} aria-label={experience.title} style={extraImages.length === 2 ? undefined : { gridTemplateColumns: "minmax(0, 1fr)" }}>
          <div className={styles.mainPhoto}>
            <img src={experience.image} alt="" />
            <div className={styles.shade} />
            {experience.type && <div className={styles.tags}><span>{experience.type}</span></div>}
            <div className={styles.desktopIntro}><Intro experience={experience} /></div>
          </div>
          {extraImages.length === 2 && <div className={styles.sidePhotos}>{extraImages.map((image) => <img key={image} src={image} alt="" />)}</div>}
          <div className={styles.mobileIntro}><Intro experience={experience} mobile /></div>
        </section>
        {facts.length > 0 && <section className={styles.facts} aria-label="Trip details">
          {facts.map(({ label, value, icon: Icon }) => <div className={styles.fact} key={label}><Icon aria-hidden="true" /><div><span>{label}</span><strong>{value}</strong></div></div>)}
        </section>}
        <div className={styles.detailsGrid}>
          <div className={styles.mainContent}>
            {experience.storyHighlights.length > 0 && <section className={styles.section}>
              <p className={styles.eyebrow}>The short version</p><h2>{experience.whySectionTitle}</h2>
              <div className={styles.reasonsGrid}>
                {experience.storyHighlights.map((item, index) => <article className={styles.reason} key={`${item}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item}</h3></div></article>)}
              </div>
            </section>}
            {(experience.trustText || experience.facts.length > 0) && <section className={styles.section}>
              <p className={styles.eyebrow}>Plan your experience</p><h2>{experience.factsSectionTitle}</h2>
              {experience.trustText && <p className={styles.sectionIntro} style={{ whiteSpace: "pre-line" }}>{experience.trustText}</p>}
              {experience.facts.length > 0 && <div className={styles.reasonsGrid}>{experience.facts.map((fact, index) => <article className={styles.reason} key={`${fact.label}-${index}`}><div><h3>{fact.label}</h3><p>{fact.value}</p></div></article>)}</div>}
            </section>}
            {experience.itinerary.length > 0 && <section className={styles.section}>
              <p className={styles.eyebrow}>The plan</p><h2>{experience.itinerarySectionTitle}</h2>
              <div className={styles.itinerary}>{experience.itinerary.map((stop, index) => <article className={styles.stop} key={`${stop.title}-${index}`}>
                <div className={styles.stopTime}><strong>{stop.time}</strong><span aria-hidden="true" /></div>
                <div className={`${styles.stopCard} ${styles.noStopImage}`}><div><h3>{stop.title}</h3><p>{stop.desc}</p></div></div>
              </article>)}</div>
            </section>}
            {(experience.highlights.included.length > 0 || experience.highlights.notIncluded.length > 0) && <section className={styles.section}>
              <p className={styles.eyebrow}>The details</p><h2>{experience.includedSectionTitle}</h2>
              <div className={styles.includedGrid}>
                {experience.highlights.included.length > 0 && <div><h3>{experience.includedLabel}</h3><ul>{experience.highlights.included.map((item, index) => <li key={`${item}-${index}`}><FiCheck aria-hidden="true" />{item}</li>)}</ul></div>}
                {experience.highlights.notIncluded.length > 0 && <div><h3>{experience.notIncludedLabel}</h3><ul>{experience.highlights.notIncluded.map((item, index) => <li className={styles.notIncludedItem} key={`${item}-${index}`}>{item}</li>)}</ul></div>}
              </div>
            </section>}
            {experience.sustainability.length > 0 && <section className={styles.section}>
              <p className={styles.eyebrow}>Before you go</p><h2>{experience.sustainabilitySectionTitle}</h2>
              <div className={styles.preparationGrid}>{experience.sustainability.map((item, index) => <article className={styles.preparationCard} key={`${item}-${index}`}><FiCheck aria-hidden="true" /><div><p>{item}</p></div></article>)}</div>
            </section>}
            {(experience.guide.name || experience.guide.bio) && <section className={styles.section}>
              <p className={styles.eyebrow}>Your host</p><h2>{experience.guideSectionTitle}</h2>
              {experience.guide.name && <h3 className="font-semibold mb-3">{experience.guide.name}</h3>}
              {experience.guide.bio && <p className="text-sm text-gray-600 leading-relaxed">{experience.guide.bio}</p>}
            </section>}
            <section className={styles.section}>
              <p className={styles.eyebrow}>Good to know</p><h2>Questions, answered</h2>
              <div className={styles.faqList}>
                <details><summary>Is my inquiry a confirmed booking?</summary><p>No. Sending an email does not make a reservation or take payment. Availability and terms must be confirmed.</p></details>
                <details><summary>How do I check dates and prices?</summary><p>Email us your preferred date and group size. We will check the details with the operator.</p></details>
              </div>
            </section>
          </div>
          <aside className={styles.booking} id="booking" aria-labelledby="crete-booking-title">
            <p className={styles.bookingLabel} id="crete-booking-title">Plan your trip</p>
            <p className={styles.bookingPrice}><strong>On request</strong></p>
            <ul className={styles.bookingBenefits}>
              <li>Share your preferred date and group size by email</li>
              <li>Availability and price must be confirmed</li>
            </ul>
            <a className={styles.reserveButton} href={inquiryUrl}>Email an availability inquiry</a>
            <p className={styles.noCharge}>This opens your email app. No booking or payment is made here.</p>
            <a className={styles.mobileBookingBar} href="#booking"><span><strong>On request</strong><small>Availability and price</small></span><b>Check dates</b></a>
          </aside>
        </div>
      </div>
    </div>
  );
}
