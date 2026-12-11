
import React, { useEffect, useRef, useState } from "react";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./AboutSeven.css";

const AboutSeven = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const res = await fetch(`${API_ENDPOINTS.BRANDS}?status=Active`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setBrands(data.data);
        } else {
          setBrands([]);
        }
      } catch (err) {
        console.error("Failed to fetch brands:", err);
        setBrands([]);
      }
    };

    fetchBrands();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [brands.length]);

  if (brands.length === 0) {
    return null;
  }

  return (
    <section
      className={`about-seven-section ${
        isVisible ? "about-seven-visible" : ""
      }`}
      ref={sectionRef}
    >
      <div className="about-seven-container">

        <div className="about-seven-heading">
          <span className="about-seven-small-line"></span>

          <p>
            Trusted Partnerships
          </p>

          <h2>
            Recognized by <span>Global Brands</span>
          </h2>

          <span className="about-seven-bottom-line"></span>
        </div>

        <div className="about-seven-logos">
          {brands.map((brand, index) => (
            <div
              className="about-seven-logo-card"
              key={brand._id || index}
              style={{ "--logo-delay": `${index * 0.13}s` }}
            >
              <div className="about-seven-logo-image">
                <img
                  src={getMediaUrl(brand.logo)}
                  alt="Partner brand logo"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutSeven;
