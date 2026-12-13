import React, { useEffect, useRef } from "react";
import "./AboutFive.css";

const features = [
  {
    number: "01",
    title: "Prime Property Locations",
    description:
      "Explore residential opportunities in selected locations across Bhubaneswar.",
    tag: "Residential Projects in Bhubaneswar",
    icon: (
      <>
        <path d="M12 21C12 21 19 14.8 19 9.5C19 5.6 15.9 3 12 3C8.1 3 5 5.6 5 9.5C5 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.7" />
      </>
    ),
  },
  {
    number: "02",
    title: "Modern Living Spaces",
    description:
      "Discover apartments designed around comfort, convenience, and contemporary lifestyles.",
    tag: "Luxury Apartments in Bhubaneswar",
    icon: (
      <>
        <rect x="5" y="3" width="10" height="18" rx="1" />
        <path d="M15 9H19V21H15" />
        <path d="M8.5 7H11.5" />
        <path d="M8.5 11H11.5" />
        <path d="M8.5 15H11.5" />
        <path d="M3 21H21" />
      </>
    ),
  },
  {
    number: "03",
    title: "Property Options for Every Need",
    description:
      "Explore different apartment configurations and commercial property options.",
    tag: "2 BHK · 3 BHK · Commercial",
    icon: (
      <>
        <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
        <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
      </>
    ),
  },
];

const AboutFive = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("about-five--visible");
          observer.unobserve(section);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="about-five"
      ref={sectionRef}
      aria-label="Why choose Utkal Property for your property search"
    >
      <div className="about-five__ambient about-five__ambient--one"></div>
      <div className="about-five__ambient about-five__ambient--two"></div>

      <div className="about-five__container">

        {/* Section Heading */}
        <div className="about-five__heading">
          <span className="about-five__eyebrow">
            <span className="about-five__eyebrow-line"></span>
            WHY UTKAL PROPERTY
            <span className="about-five__eyebrow-line"></span>
          </span>

          <h2>
            Why Choose <span>Utkal Property</span> for Your Property Search?
          </h2>

          <p>
            Choosing the right real estate partner matters. At Utkal Property,
            we focus on understanding your needs and helping you explore
            suitable properties with confidence.
          </p>

          <div className="about-five__heading-decoration">
            <span></span>
            <i></i>
            <span></span>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="about-five__grid">
          {features.map((feature, index) => (
            <div
              className="about-five__item"
              key={feature.number}
              style={{ "--card-index": index }}
            >
              <article className="about-five__card">
                <div className="about-five__card-top">
                  <span className="about-five__number">
                    {feature.number}
                  </span>

                  <span className="about-five__corner"></span>
                </div>

                <div className="about-five__icon-wrap">
                  <span className="about-five__icon-circle"></span>

                  <div className="about-five__icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {feature.icon}
                    </svg>
                  </div>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="about-five__card-bottom">
                  <span className="about-five__gold-line"></span>
                  <span className="about-five__card-label">
                    {feature.tag}
                  </span>
                  <span className="about-five__gold-line"></span>
                </div>

                <span className="about-five__watermark">
                  {feature.number}
                </span>
              </article>
            </div>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="about-five__footer">
          <span className="about-five__footer-line"></span>
          <span>YOUR PROPERTY JOURNEY, OUR PRIORITY</span>
          <span className="about-five__footer-line"></span>
        </div>

      </div>
    </section>
  );
};

export default AboutFive;