
import React from "react";
import {
  FiMapPin,
  FiHome,
  FiMaximize2,
  FiShield,
  FiUsers,
  FiDroplet,
  FiActivity,
  FiGlobe,
  FiTruck,
  FiArrowRight,
  FiSend,
  FiMail,
  FiPhone,
} from "react-icons/fi";

import "./NewProjectDetailsMain.css";

// Main project image
import projectImage from "../../assets/blogdetail1.jpg";

// Floor plan images
import floorPlan2BHK from "../../assets/blogph3.jpg";
import floorPlan3BHK from "../../assets/blogph4.jpg";
import floorPlanPremium from "../../assets/blogph2.jpg";

// Gallery images
import gallery1 from "../../assets/featured-1.jpg";
import gallery2 from "../../assets/featured-2.jpg";
import gallery3 from "../../assets/featured-3.jpg";
import gallery4 from "../../assets/featured-4.jpg";

const NewProjectDetailsMain = () => {
  const amenities = [
    { icon: <FiDroplet />, title: "Swimming Pool" },
    { icon: <FiActivity />, title: "Gymnasium" },
    { icon: <FiUsers />, title: "Club House" },
    { icon: <FiGlobe />, title: "Landscaped Garden" },
    { icon: <FiTruck />, title: "Parking Space" },
    { icon: <FiShield />, title: "24x7 Security" },
  ];

  const floorPlans = [
    {
      image: floorPlan2BHK,
      title: "2 BHK Plan",
      area: "900 Sq.Ft.",
    },
    {
      image: floorPlan3BHK,
      title: "3 BHK Plan",
      area: "1200 Sq.Ft.",
    },
    {
      image: floorPlanPremium,
      title: "3 BHK Premium",
      area: "1300 Sq.Ft.",
    },
  ];

  const galleryImages = [
    { image: gallery1, alt: "Luxury living room" },
    { image: gallery2, alt: "Premium bedroom" },
    { image: gallery3, alt: "Modern kitchen" },
    { image: gallery4, alt: "Beautiful landscaped garden" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
    e.target.reset();
  };

  return (
    <section className="NewProjectDetailsMain">
      <div className="NewProjectDetailsMain-container">

        {/* ABOUT PROJECT */}
        <div className="NewProjectDetailsMain-about">

          <div className="NewProjectDetailsMain-aboutImage">
            <img
              src={projectImage}
              alt="Utkal Serenity Residential Project"
            />
          </div>

          <div className="NewProjectDetailsMain-aboutContent">
            <div className="NewProjectDetailsMain-sectionHeading">
              <span></span>
              <h2>About Utkal Serenity</h2>
            </div>

            <p>
              Utkal Serenity is a premium residential project designed
              to offer a perfect blend of modern living and peaceful
              surroundings. With spacious homes, world-class amenities
              and excellent connectivity, it's the ideal place for your
              dream home.
            </p>

            {/* PROJECT HIGHLIGHTS */}
            <div className="NewProjectDetailsMain-highlights">

              <div className="NewProjectDetailsMain-highlight">
                <FiHome />
                <h4>2 & 3 BHK</h4>
                <span>Apartments</span>
              </div>

              <div className="NewProjectDetailsMain-highlight">
                <FiMapPin />
                <h4>Prime</h4>
                <span>Location</span>
              </div>

              <div className="NewProjectDetailsMain-highlight">
                <FiMaximize2 />
                <h4>Modern</h4>
                <span>Amenities</span>
              </div>

              <div className="NewProjectDetailsMain-highlight">
                <FiGlobe />
                <h4>Green</h4>
                <span>Environment</span>
              </div>

            </div>
          </div>
        </div>

        {/* AMENITIES */}
        <div className="NewProjectDetailsMain-section">
          <div className="NewProjectDetailsMain-centeredHeading">
            <span></span>
            <h2>Amenities</h2>
            <span></span>
          </div>

          <div className="NewProjectDetailsMain-amenitiesGrid">
            {amenities.map((item, index) => (
              <div
                className="NewProjectDetailsMain-amenityCard"
                key={index}
              >
                <div className="NewProjectDetailsMain-amenityIcon">
                  {item.icon}
                </div>
                <h4>{item.title}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* FLOOR PLANS */}
        <div className="NewProjectDetailsMain-section">
          <div className="NewProjectDetailsMain-centeredHeading">
            <span></span>
            <h2>Floor Plans</h2>
            <span></span>
          </div>

          <div className="NewProjectDetailsMain-floorGrid">
            {floorPlans.map((plan, index) => (
              <div
                className="NewProjectDetailsMain-floorCard"
                key={index}
              >
                <div className="NewProjectDetailsMain-floorImage">
                  <img src={plan.image} alt={plan.title} />
                </div>

                <div className="NewProjectDetailsMain-floorContent">
                  <h3>{plan.title}</h3>
                  <p>Built-up Area</p>
                  <h4>{plan.area}</h4>

                  <button
                    type="button"
                    className="NewProjectDetailsMain-viewPlan"
                    onClick={() => window.open(plan.image, "_blank")}
                  >
                    View Plan <FiArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GALLERY */}
        <div className="NewProjectDetailsMain-section">
          <div className="NewProjectDetailsMain-centeredHeading">
            <span></span>
            <h2>Gallery</h2>
            <span></span>
          </div>

          <div className="NewProjectDetailsMain-galleryGrid">
            {galleryImages.map((item, index) => (
              <div
                className="NewProjectDetailsMain-galleryItem"
                key={index}
              >
                <img src={item.image} alt={item.alt} />
              </div>
            ))}
          </div>
        </div>

        {/* LOCATION AND ENQUIRY */}
        <div className="NewProjectDetailsMain-bottom">

          <div className="NewProjectDetailsMain-location">
            <div className="NewProjectDetailsMain-locationContent">
              <h2>
                <FiMapPin />
                Project Location
              </h2>

              <h4>Cuttack, Odisha</h4>

              <p>
                Easily connected to schools, hospitals, shopping
                centers and major landmarks. Enjoy comfortable living
                with everything you need nearby.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Cuttack+Odisha"
                target="_blank"
                rel="noopener noreferrer"
                className="NewProjectDetailsMain-mapButton"
              >
                View on Google Maps <FiArrowRight />
              </a>
            </div>

            <div className="NewProjectDetailsMain-map">
              <iframe
                title="Utkal Serenity Location"
                src="https://www.google.com/maps?q=Cuttack%2C%20Odisha&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* ENQUIRY FORM */}
          <div className="NewProjectDetailsMain-enquiry">
            <h2>
              <FiSend /> Enquire Now
            </h2>

            <p>Get more details about Utkal Serenity</p>

            <form onSubmit={handleSubmit}>
              <div className="NewProjectDetailsMain-inputGroup">
                <FiUsers />
                <input
                  type="text"
                  placeholder="Your Name"
                  aria-label="Your Name"
                  required
                />
              </div>

              <div className="NewProjectDetailsMain-inputGroup">
                <FiPhone />
                <input
                  type="tel"
                  placeholder="Your Mobile Number"
                  aria-label="Your Mobile Number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="NewProjectDetailsMain-inputGroup">
                <FiMail />
                <input
                  type="email"
                  placeholder="Your Email Address"
                  aria-label="Your Email Address"
                  required
                />
              </div>

              <button type="submit">
                <FiSend />
                Send Enquiry
                <FiArrowRight />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NewProjectDetailsMain;
