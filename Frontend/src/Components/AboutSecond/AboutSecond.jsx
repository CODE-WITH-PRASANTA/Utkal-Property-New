import React, { useEffect, useState } from "react";
import "./AboutSecond.css";

import sliderAbout1 from "../../assets/home-1.webp";
import sliderAbout2 from "../../assets/home-2.webp";
import sliderAbout3 from "../../assets/home-3.webp";
import sliderAbout4 from "../../assets/home-4.webp";
import sliderAbout5 from "../../assets/home-5.webp";
import sliderAbout6 from "../../assets/home-6.webp";

/* ---------- Slides (6 SEO keywords) ---------- */
const aboutCards = [
  {
    image: sliderAbout1,
    keyword: "Real Estate Company in Bhubaneswar",
    title: "Your Trusted Property Partner",
  },
  {
    image: sliderAbout2,
    keyword: "Flats for Sale in Bhubaneswar",
    title: "Find Your Dream Flat",
  },
  {
    image: sliderAbout3,
    keyword: "Residential Projects in Bhubaneswar",
    title: "Thoughtfully Planned Communities",
  },
  {
    image: sliderAbout4,
    keyword: "Luxury Apartments in Bhubaneswar",
    title: "Premium Living, Elevated",
  },
  {
    image: sliderAbout5,
    keyword: "2 BHK Flats in Bhubaneswar",
    title: "Smart Homes for Small Families",
  },
  {
    image: sliderAbout6,
    keyword: "3 BHK Flats in Bhubaneswar",
    title: "Spacious Apartments for Growing Families",
  },
];

/* ---------- Remaining SEO keywords (brand, investors, new projects) ---------- */
const popularSearches = [
  "Utkal Property Bhubaneswar",
  "Utkal Property Odisha",
  "Property Investment in Bhubaneswar",
  "New Residential Projects in Odisha",
];

const highlights = [
  "2 BHK flats, spacious 3 BHK apartments and commercial properties",
  "Property visits arranged with convenience and transparency",
  "Guidance shaped around your location, lifestyle and investment goals",
];

/* ---------- Structured data for Google ---------- */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Utkal Property",
  description:
    "Utkal Property is a real estate brand helping individuals and families explore residential and commercial property opportunities in Bhubaneswar, Odisha.",
  areaServed: {
    "@type": "City",
    name: "Bhubaneswar",
    containedInPlace: { "@type": "State", name: "Odisha" },
  },
  keywords: [
    "Utkal Property Bhubaneswar",
    "Utkal Property Odisha",
    "Real Estate Company in Bhubaneswar",
    "Flats for Sale in Bhubaneswar",
    "Residential Projects in Bhubaneswar",
    "Luxury Apartments in Bhubaneswar",
    "2 BHK Flats in Bhubaneswar",
    "3 BHK Flats in Bhubaneswar",
    "Property Investment in Bhubaneswar",
    "New Residential Projects in Odisha",
  ].join(", "),
};

const AboutSecond = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = aboutCards.length;

  const goNext = () => setActive((prev) => (prev + 1) % total);
  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);

  /* ---------- Auto slide (pauses on hover) ---------- */
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const current = aboutCards[active];

  return (
    <section
      className="about-second"
      aria-label="About Utkal Property"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="about-second__container">

        {/* ========== LEFT : IMAGE ========== */}
        <div className="about-second__visual">

          <div className="about-second__frame" aria-hidden="true"></div>

          <div className="about-second__stage">
            {aboutCards.map((card, index) => (
              <img
                key={card.keyword}
                src={card.image}
                alt={`${card.keyword} - Utkal Property`}
                loading={index === 0 ? "eager" : "lazy"}
                className={`about-second__img ${
                  index === active ? "is-active" : ""
                }`}
              />
            ))}

            <div className="about-second__shade"></div>

            {/* location badge */}
            <div className="about-second__badge">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21C12 21 19 14.8 19 9.5C19 5.6 15.9 3 12 3C8.1 3 5 5.6 5 9.5C5 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.6" />
              </svg>
              <span>Bhubaneswar, Odisha</span>
            </div>

            {/* arrows */}
            <button
              type="button"
              className="about-second__arrow about-second__arrow--left"
              onClick={goPrev}
              aria-label="Previous image"
            >
              <span>‹</span>
            </button>

            <button
              type="button"
              className="about-second__arrow about-second__arrow--right"
              onClick={goNext}
              aria-label="Next image"
            >
              <span>›</span>
            </button>

            {/* floating caption card */}
            <div className="about-second__caption" key={active}>
              <span className="about-second__caption-cat">{current.keyword}</span>
              <div className="about-second__caption-row">
                <h3>{current.title}</h3>
                <span className="about-second__number">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          {/* thumbnails */}
          <div className="about-second__thumbs">
            {aboutCards.map((card, index) => (
              <button
                type="button"
                key={card.keyword}
                className={`about-second__thumb ${
                  index === active ? "is-active" : ""
                }`}
                onClick={() => setActive(index)}
                aria-label={`Show ${card.keyword}`}
              >
                <img src={card.image} alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* ========== RIGHT : CONTENT ========== */}
        <div className="about-second__content">

          {/* heading + description */}
          <div className="about-second__intro">
            <span className="about-second__eyebrow">ABOUT UTKAL PROPERTY</span>

            <h2>
              Your Real Estate Partner in <em>Bhubaneswar</em>
            </h2>

            <span className="about-second__divider" aria-hidden="true"></span>

            <p className="about-second__lead">
              <strong>Utkal Property</strong> is a real estate brand focused on
              helping individuals and families explore residential and
              commercial property opportunities in Bhubaneswar, Odisha.
            </p>

            <p>
              Our approach combines an understanding of property requirements,
              location preferences, modern lifestyle expectations, and
              investment goals. From exploring available apartments to
              arranging property visits, we aim to make the property journey
              convenient and transparent.
            </p>

          </div>

          {/* keywords + highlights */}
          <div className="about-second__details">

            <div className="about-second__keywords">
              <span className="about-second__label">
                What are you looking for?
              </span>

              <div className="about-second__chips">
                {aboutCards.map((card, index) => (
                  <button
                    type="button"
                    key={card.keyword}
                    className={`about-second__chip ${
                      index === active ? "is-active" : ""
                    }`}
                    onClick={() => setActive(index)}
                  >
                    {card.keyword}
                  </button>
                ))}
              </div>
            </div>

            <ul className="about-second__list">
              {highlights.map((item) => (
                <li key={item}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M7.5 12.5L10.5 15.5L16.5 9" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* popular searches */}
          <div className="about-second__tags">
            <span className="about-second__label">Popular searches</span>

            <div className="about-second__tags-list">
              {popularSearches.map((tag) => (
                <span className="about-second__tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a href="/properties" className="about-second__cta">
            <span>Explore Properties</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12H19" />
              <path d="M13 6L19 12L13 18" />
            </svg>
          </a>
        </div>

      </div>
    </section>
  );
};

export default AboutSecond;