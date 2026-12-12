import React, { useEffect, useRef, useState } from "react";
import "./AboutFour.css";
import familyImage from "../../assets/home-5.webp";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const features = [
  {
    title: "Legally Vetted Properties",
    text: "Browse verified residential and commercial options across Bhubaneswar.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 2L4 6V12C4 16.5 7.4 20.7 12 22C16.6 20.7 20 16.5 20 12V6L12 2Z" />
        <path d="M8.5 12L11 14.5L15.5 9.5" />
      </svg>
    ),
  },
  {
    title: "Property Visits Arranged",
    text: "We schedule site visits so you can see homes in person, at your convenience.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10H21" />
        <path d="M8 3V7" />
        <path d="M16 3V7" />
        <path d="M9 15L11 17L15 13" />
      </svg>
    ),
  },
  {
    title: "Transparent Guidance",
    text: "Clear support with valuation, home loans and registration at every step.",
    icon: (
      <svg {...iconProps}>
        <path d="M14 3H7C5.9 3 5 3.9 5 5V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V8L14 3Z" />
        <path d="M14 3V8H19" />
        <path d="M9 13H15" />
        <path d="M9 17H13" />
      </svg>
    ),
  },
  {
    title: "Residential & Commercial",
    text: "From a 2 BHK flat to a 3 BHK apartment or a commercial property.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 21H21" />
        <path d="M5 21V8L12 3L19 8V21" />
        <path d="M9 21V14H15V21" />
        <path d="M10 10H14" />
      </svg>
    ),
  },
];

const keywordTags = [
  "Flats for Sale in Bhubaneswar",
  "2 BHK Flats",
  "3 BHK Flats",
  "Luxury Apartments",
  "Commercial Property",
];

const AboutFour = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="about-four"
      ref={sectionRef}
      aria-label="Utkal Property - your trusted property partner in Bhubaneswar"
    >
      <div className="about-four__container">

        {/* LEFT IMAGE */}
        <div
          className={`about-four__visual ${
            visible ? "about-four__visible" : ""
          }`}
        >
          <div className="about-four__image-wrap">
            <img
              src={familyImage}
              alt="Happy family enjoying their new home in Bhubaneswar - Utkal Property"
              className="about-four__image"
              loading="lazy"
            />

            <div className="about-four__image-overlay"></div>
          </div>

          {/* FLOATING CLIENT CARD */}
          <div className="about-four__client-card">
            <div className="about-four__client-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>

            <div className="about-four__client-info">
              <span>Total Clients</span>
              <strong>
                {visible ? <AnimatedNumber target={7000} /> : "0"}+
              </strong>
            </div>
          </div>

          {/* FLOATING TRUST BADGE */}
          <div className="about-four__badge">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L4 6V12C4 16.5 7.4 20.7 12 22C16.6 20.7 20 16.5 20 12V6L12 2Z" />
              <path d="M8.5 12L11 14.5L15.5 9.5" />
            </svg>
            <span>Legally Vetted Properties</span>
          </div>

          {/* DECORATIVE GOLD ELEMENTS */}
          <div className="about-four__image-decoration"></div>
          <div className="about-four__image-decoration about-four__image-decoration--top"></div>
        </div>

        {/* RIGHT CONTENT */}
        <div
          className={`about-four__content ${
            visible ? "about-four__visible" : ""
          }`}
        >
          <span className="about-four__eyebrow">
            <span></span>
            YOUR TRUSTED PROPERTY PARTNER
          </span>

          <h2>
            Local expertise for
            <span> homes in Bhubaneswar</span>
          </h2>

          <div className="about-four__heading-line"></div>

          <p className="about-four__description about-four__description--lead">
            Finding the right home should be an exceptional experience. With
            deep local knowledge of Bhubaneswar and a commitment to
            transparency, <strong>Utkal Property</strong> helps individuals and
            families discover residential and commercial properties that match
            their lifestyle.
          </p>


          {/* FEATURES */}
          <ul className="about-four__features">
            {features.map((item, index) => (
              <li
                className="about-four__feature"
                key={item.title}
                style={{ "--feature-index": index }}
              >
                <span className="about-four__feature-icon">{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* KEYWORD TAGS */}
          <div className="about-four__tags">
            {keywordTags.map((tag) => (
              <span className="about-four__tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="about-four__actions">
            <a href="/properties" className="about-four__button">
              <span>Explore Properties</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a href="/contact" className="about-four__button about-four__button--ghost">
              <span>Talk to an Advisor</span>
            </a>
          </div>

          <div className="about-four__trust">
            <span className="about-four__trust-line"></span>
            <span>EXPERIENCE THE DIFFERENCE</span>
          </div>
        </div>

      </div>
    </section>
  );
};

/* ANIMATED CLIENT COUNTER */
const AnimatedNumber = ({ target }) => {
  const [number, setNumber] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const start = performance.now();
    let frame;

    const update = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);

      setNumber(Math.floor(target * ease));

      if (progress < 1) {
        frame = requestAnimationFrame(update);
      }
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [target]);

  return <>{number.toLocaleString("en-US")}</>;
};

export default AboutFour;