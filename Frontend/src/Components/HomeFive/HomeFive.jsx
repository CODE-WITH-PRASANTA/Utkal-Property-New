import React, { useEffect, useRef, useState } from 'react';
import './HomeFive.css';

import perfectHome1 from '../../assets/home-1.webp';
import perfectHome2 from '../../assets/home-2.webp';
import perfectHome3 from '../../assets/home-5.webp';

/* ---------- Smooth count-up hook ---------- */
const useCountUp = (end, start, duration = 2400) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();

    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
      setValue(end * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    // small delay so the count starts as the card appears
    const timer = setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 700);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [end, start, duration]);

  return value;
};

const HomeFive = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  /* ---------- Scroll trigger ---------- */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const count = useCountUp(14, inView);
  const countText = count >= 14 ? '14' : count.toFixed(1);

  const features = [
    {
      title: 'Find Real Estate',
      description: 'Discover your ideal address in Bhubaneswar',
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M5 22L24 6L43 22" />
          <path d="M11 18V41H31V28" />
          <path d="M18 41V29H27V41" />
          <circle cx="35" cy="32" r="8" />
          <path d="M41 38L46 43" />
          <circle cx="24" cy="17" r="4" />
        </svg>
      ),
    },
    {
      title: 'Meet Realtor',
      description: 'Meet your trusted property advisors',
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="15" y="4" width="19" height="15" rx="3" />
          <path d="M24 19V26M18 25L13 31M30 25L36 31" />
          <circle cx="11" cy="31" r="6" />
          <circle cx="37" cy="31" r="6" />
          <path d="M2 45C2 37 20 37 20 45M28 45C28 37 46 37 46 45" />
        </svg>
      ),
    },
    {
      title: 'Take the Keys',
      steps: [
        {
          label: 'Explore Verified Homes:',
          text: 'Browse legally vetted properties across Bhubaneswar tailored to your budget',
        },
        {
          label: 'Transparent Dealings & Guidance:',
          text: 'Get complete support with site visits, valuation, home loans, and registration',
        },
        {
          label: 'Take the Keys:',
          text: 'Step into a home your family is proud to call its own',
        },
      ],
      icon: (
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="21" cy="16" r="9" />
          <path d="M21 11V16L25 19" />
          <path d="M9 27L19 17L29 27" />
          <path d="M12 25V42H28V25" />
          <path d="M20 42V33H25V42" />
          <circle cx="34" cy="12" r="5" />
          <path d="M34 17V25M30 21H38" />
        </svg>
      ),
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`home-five-section ${inView ? 'is-visible' : ''}`}
    >
      <div className="home-five-container">

        {/* LEFT IMAGE COLLAGE */}
        <div className="home-five-gallery">

          <div className="home-five-image home-five-image-one">
            <img src={perfectHome1} alt="Beautiful family home" />
          </div>

          <div className="home-five-image home-five-image-two">
            <img src={perfectHome2} alt="Happy family enjoying their home" />
          </div>

          <div className="home-five-image home-five-image-three">
            <img src={perfectHome3} alt="Luxury modern property" />
          </div>

          {/* FLOATING VERIFIED CHIP */}
          <div className="home-five-chip">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L4 6V12C4 16.5 7.4 20.7 12 22C16.6 20.7 20 16.5 20 12V6L12 2Z" />
              <path d="M8.5 12L11 14.5L15.5 9.5" />
            </svg>
            <span>Legally Verified Homes</span>
          </div>

          {/* FLOATING STATISTICS CARD */}
          <div className="home-five-stat-card">
            <div className="home-five-stat-icon">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 23L24 7L43 23" />
                <path d="M11 19V41H37V19" />
                <path d="M19 41V29H29V41" />
                <circle cx="16" cy="13" r="5" />
                <path d="M16 10V13L18 15" />
                <path d="M30 24H34V29H30Z" />
              </svg>
            </div>

            <div className="home-five-stat-content">
              <span>Properties For Sale</span>
              <h3>
                <span className="home-five-count">{countText}</span>K
              </h3>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="home-five-content">

          <div className="home-five-heading">
            <span className="home-five-eyebrow">How It Works</span>

            <h2>Find your next home</h2>

            <span className="home-five-divider" aria-hidden="true"></span>

            <p>Guided by Trust and Transparency</p>
          </div>

          {/* FEATURES */}
          <div className="home-five-features">
            {features.map((feature, index) => (
              <div
                className="home-five-feature"
                key={feature.title}
                style={{ '--feature-index': index }}
              >
                <div className="home-five-feature-icon">
                  <div className="home-five-icon-circle"></div>
                  {feature.icon}
                </div>

                <div className="home-five-feature-text">
                  <h3>{feature.title}</h3>
                  {feature.description && <p>{feature.description}</p>}
                  {feature.steps && (
                    <ol className="home-five-feature-steps">
                      {feature.steps.map((step) => (
                        <li key={step.label}>
                          <strong>{step.label}</strong> {step.text}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>

                <span className="home-five-feature-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a href="/properties" className="home-five-cta">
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

export default HomeFive;