import React, { useEffect, useRef, useState } from "react";
import "./AboutThird.css";

/* ---------- Icons ---------- */
const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const amenities = [
  {
    id: 1,
    title: "Landscaped Gardens",
    description: "Green, open spaces for fresh air and peaceful evening walks.",
    icon: (
      <svg {...iconProps}>
        <circle cx="24" cy="17" r="11" />
        <path d="M24 28V43" />
        <path d="M24 35L17 29" />
        <path d="M24 32L31 26" />
        <path d="M15 43H33" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Clubhouse",
    description: "A elegant space to relax, celebrate and meet your neighbours.",
    icon: (
      <svg {...iconProps}>
        <path d="M5 21L24 7L43 21" />
        <path d="M9 19V42H39V19" />
        <path d="M19 42V30H29V42" />
        <path d="M24 15V19" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Swimming Pool",
    description: "Refreshing leisure and exercise for every age in the family.",
    icon: (
      <svg {...iconProps}>
        <path d="M5 33C9 29 13 29 17 33C21 37 25 37 29 33C33 29 37 29 43 33" />
        <path d="M5 41C9 37 13 37 17 41C21 45 25 45 29 41C33 37 37 37 43 41" />
        <path d="M15 27V9C15 6.5 19 6.5 19 9" />
        <path d="M29 27V9C29 6.5 33 6.5 33 9" />
        <path d="M15 15H29" />
        <path d="M15 21H29" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Fitness Centre",
    description: "Stay active every day without stepping out of your community.",
    icon: (
      <svg {...iconProps}>
        <path d="M14 14V34" />
        <path d="M34 14V34" />
        <path d="M14 24H34" />
        <path d="M8 18V30" />
        <path d="M40 18V30" />
        <path d="M4 22V26" />
        <path d="M44 22V26" />
      </svg>
    ),
  },
  {
    id: 5,
    title: "Children's Play Area",
    description: "Safe and joyful spaces where children can play and grow.",
    icon: (
      <svg {...iconProps}>
        <circle cx="24" cy="24" r="18" />
        <circle cx="17" cy="20" r="1.8" />
        <circle cx="31" cy="20" r="1.8" />
        <path d="M15 28C19 35 29 35 33 28" />
      </svg>
    ),
  },
  {
    id: 6,
    title: "Dedicated Parking",
    description: "Secure, well-planned parking for residents and their guests.",
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="7" width="34" height="34" rx="8" />
        <path d="M19 34V14H27C32 14 32 24 27 24H19" />
      </svg>
    ),
  },
  {
    id: 7,
    title: "24/7 Security",
    description: "Round-the-clock safety for complete peace of mind.",
    icon: (
      <svg {...iconProps}>
        <path d="M24 4L8 10V22C8 32.5 14.5 40.5 24 44C33.5 40.5 40 32.5 40 22V10L24 4Z" />
        <path d="M16.5 24L22 29.5L32 18.5" />
      </svg>
    ),
  },
  {
    id: 8,
    title: "Power Backup",
    description: "Uninterrupted power for common areas and everyday comfort.",
    icon: (
      <svg {...iconProps}>
        <path d="M27 4L9 27H22L20 44L39 20H26L27 4Z" />
      </svg>
    ),
  },
  {
    id: 9,
    title: "Community Spaces",
    description: "Shared areas that bring families together and build bonds.",
    icon: (
      <svg {...iconProps}>
        <circle cx="24" cy="15" r="6" />
        <circle cx="10" cy="19" r="4.5" />
        <circle cx="38" cy="19" r="4.5" />
        <path d="M12 41C12 33 17 28 24 28C31 28 36 33 36 41" />
        <path d="M2 38C2 32 5 28 10 28" />
        <path d="M46 38C46 32 43 28 38 28" />
      </svg>
    ),
  },
  {
    id: 10,
    title: "Lift Facilities",
    description: "Smooth, convenient access to every floor for the whole family.",
    icon: (
      <svg {...iconProps}>
        <rect x="9" y="5" width="30" height="38" rx="4" />
        <path d="M24 5V43" />
        <path d="M14 19L17.5 14.5L21 19" />
        <path d="M27 29L30.5 33.5L34 29" />
      </svg>
    ),
  },
];

const AboutThird = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  /* ---------- Scroll trigger ---------- */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-third ${isVisible ? "is-visible" : ""}`}
      ref={sectionRef}
      aria-label="Modern amenities in Utkal Property residential projects"
    >
      <div className="about-third__container">

        {/* SECTION HEADING */}
        <div className="about-third__heading">
          <span className="about-third__eyebrow">LIFESTYLE AMENITIES</span>

          <h2>
            Experience a Better Lifestyle with <span>Modern Amenities</span>
          </h2>

          <span className="about-third__divider" aria-hidden="true"></span>

          <p>
            A home should offer more than four walls. It should provide
            comfort, convenience, and spaces where families can enjoy everyday
            life. Explore residential projects with lifestyle amenities
            designed to make daily living more enjoyable.
          </p>
        </div>

        {/* AMENITY CARDS */}
        <div className="about-third__grid">
          {amenities.map((item, index) => (
            <article
              className="about-third__card"
              key={item.id}
              style={{ "--card-index": index }}
            >
              <div className="about-third__card-top">
                <span className="about-third__card-number">
                  {String(item.id).padStart(2, "0")}
                </span>

                <span className="about-third__gold-line"></span>
              </div>

              <div className="about-third__icon">{item.icon}</div>

              <div className="about-third__content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="about-third__card-footer">
                <span>WHERE AVAILABLE</span>
                <span className="about-third__footer-dot"></span>
              </div>
            </article>
          ))}
        </div>

        {/* NOTE + CTA */}
        <div className="about-third__bottom">
          <div className="about-third__note">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8V8.01" />
              <path d="M11 12H12V16H13" />
            </svg>
            <span>
              Amenities vary by project. Available in select residential
              projects in Bhubaneswar.
            </span>
          </div>

          <a href="/new-project" className="about-third__cta">
            <span>View Residential Projects</span>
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

export default AboutThird;