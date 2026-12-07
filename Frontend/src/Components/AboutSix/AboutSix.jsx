import React, { useState, useEffect } from "react";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./AboutSix.css";

const AUTOPLAY_DELAY = 3500;

const AboutSix = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState(1);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDirection, setSlideDirection] = useState("next");

  // Write a Review Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    role: "",
    location: "",
    rating: 5,
    message: "",
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let isMounted = true;
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_ENDPOINTS.TESTIMONIALS}?status=Published`);
        const json = await res.json();
        if (isMounted && json && json.success && Array.isArray(json.data)) {
          setTestimonials(
            json.data.map((t) => ({
              id: t._id,
              name: t.name,
              role: t.role || "",
              location: t.location || "",
              rating: t.rating || 5,
              message: t.message,
              image: t.image ? getMediaUrl(t.image) : "",
            }))
          );
          setActiveIndex(0);
          setIncomingIndex(json.data.length > 1 ? 1 : 0);
        } else if (isMounted) {
          setTestimonials([]);
        }
      } catch (err) {
        console.error("Failed to fetch testimonials:", err);
        if (isMounted) setTestimonials([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTestimonials();
    return () => {
      isMounted = false;
    };
  }, []);

  const startSlide = (targetIndex, direction = "next") => {
    if (isSliding || testimonials.length < 2 || targetIndex === activeIndex) return;
    setIncomingIndex(targetIndex);
    setSlideDirection(direction);
    setIsSliding(true);
  };

  useEffect(() => {
    if (isSliding || testimonials.length < 2) return;
    const timer = setTimeout(() => {
      const nextIndex = (activeIndex + 1) % testimonials.length;
      startSlide(nextIndex, "next");
    }, AUTOPLAY_DELAY);
    return () => clearTimeout(timer);
  }, [activeIndex, isSliding, testimonials.length]);

  const handleSlideEnd = (event) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform" ||
      !isSliding ||
      testimonials.length < 2
    ) {
      return;
    }

    setActiveIndex(incomingIndex);
    setIncomingIndex(
      slideDirection === "next"
        ? (incomingIndex + 1) % testimonials.length
        : (incomingIndex - 1 + testimonials.length) % testimonials.length
    );
    setIsSliding(false);
  };

  const previousTestimonial = () => {
    if (testimonials.length < 2) return;
    const previousIndex =
      (activeIndex - 1 + testimonials.length) % testimonials.length;
    startSlide(previousIndex, "previous");
  };

  const nextTestimonial = () => {
    if (testimonials.length < 2) return;
    const nextIndex = (activeIndex + 1) % testimonials.length;
    startSlide(nextIndex, "next");
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!reviewForm.name.trim() || !reviewForm.message.trim()) {
      setSubmitError("Please enter your name and review.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    setSubmitSuccess("");

    try {
      const fd = new FormData();
      fd.append("name", reviewForm.name.trim());
      fd.append("role", reviewForm.role.trim());
      fd.append("location", reviewForm.location.trim());
      fd.append("rating", String(reviewForm.rating));
      fd.append("message", reviewForm.message.trim());
      if (photoFile) {
        fd.append("image", photoFile);
      }

      const res = await fetch(API_ENDPOINTS.TESTIMONIALS, {
        method: "POST",
        body: fd,
      });
      const json = await res.json().catch(() => null);

      if (!res.ok || !json?.success) {
        setSubmitError(json?.message || "Failed to submit review. Please try again.");
        return;
      }

      setSubmitSuccess(json.message || "Thank You for review");
      setReviewForm({ name: "", role: "", location: "", rating: 5, message: "" });
      setPhotoFile(null);
      setTimeout(() => {
        setModalOpen(false);
        setSubmitSuccess("");
      }, 1800);
    } catch {
      setSubmitError("Network error while submitting your review.");
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating =
    testimonials.length > 0
      ? (
          testimonials.reduce((sum, t) => sum + (Number(t.rating) || 5), 0) /
          testimonials.length
        ).toFixed(1)
      : "0.0";

  const renderCard = (index, position) => {
    const testimonial = testimonials[index];
    if (!testimonial) return null;

    return (
      <div
        className="about-six__testimonial-card"
        key={`${testimonial.id}-${position}`}
        aria-hidden={position === 1 && !isSliding}
      >
        <div className="about-six__profile">
          <div className="about-six__image-wrap">
            {testimonial.image ? (
              <img src={testimonial.image} alt={testimonial.name} />
            ) : (
              <div className="about-six__avatar-fallback">
                {testimonial.name ? testimonial.name.charAt(0).toUpperCase() : "U"}
              </div>
            )}
            <span className="about-six__verified">✓</span>
          </div>

          <div className="about-six__profile-info">
            <h3>{testimonial.name}</h3>
            {testimonial.role && <p>{testimonial.role}</p>}
            {testimonial.location && (
              <span className="about-six__location">
                ✦ {testimonial.location}
              </span>
            )}
          </div>

          <div className="about-six__quote-mark">“</div>
        </div>

        <div className="about-six__divider">
          <span></span>
        </div>

        <div className="about-six__rating">
          <div className="about-six__rating-stars">
            {Array.from({ length: testimonial.rating }, (_, starIndex) => (
              <span key={starIndex}>★</span>
            ))}
          </div>
          <span>Verified Client Experience</span>
        </div>

        <p className="about-six__message">"{testimonial.message}"</p>

        <div className="about-six__card-footer">
          <div className="about-six__footer-brand">
            <span className="about-six__footer-symbol">✦</span>
            <div>
              <strong>UTKAL PROPERTY</strong>
              <small>Trusted Real Estate Solutions</small>
            </div>
          </div>

          {testimonials.length > 1 && (
            <div className="about-six__navigation">
              <button
                type="button"
                onClick={previousTestimonial}
                aria-label="Previous testimonial"
                disabled={isSliding}
              >
                ‹
              </button>

              <div className="about-six__pagination">
                <span>{String(activeIndex + 1).padStart(2, "0")}</span>
                <span className="about-six__pagination-line"></span>
                <span>{String(testimonials.length).padStart(2, "0")}</span>
              </div>

              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                disabled={isSliding}
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="about-six">
      <div className="about-six__container">
        {/* LEFT CONTENT */}
        <div className="about-six__left">
          <div className="about-six__eyebrow">
            <span className="about-six__eyebrow-line"></span>
            CLIENT EXPERIENCES
            <span className="about-six__eyebrow-line"></span>
          </div>

          <h2>
            What Our Clients
            <br />
            Are <span>Saying About Us</span>
          </h2>

          <p className="about-six__intro">
            Every property journey tells a story. Read genuine reviews from our
            buyers, sellers, and investors across Odisha.
          </p>

          <div className="about-six__stats">
            <div className="about-six__stat-item">
              <h3>{testimonials.length}</h3>
              <p>Verified Reviews</p>
              <span className="about-six__stat-line"></span>
            </div>

            <div className="about-six__stat-divider"></div>

            <div className="about-six__stat-item">
              <h3>{avgRating}</h3>
              <p>Average Rating</p>
              <div className="about-six__stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star}>★</span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-six__write-wrap">
            <button
              type="button"
              className="about-six__write-btn"
              onClick={() => {
                setSubmitError("");
                setSubmitSuccess("");
                setModalOpen(true);
              }}
            >
              ✍ Write a Review
            </button>
          </div>
        </div>

        {/* RIGHT TESTIMONIAL */}
        <div className="about-six__right">
          {loading ? (
            <div className="about-six__testimonial-card" style={{ textAlign: "center", padding: "3rem" }}>
              Loading testimonials...
            </div>
          ) : testimonials.length === 0 ? (
            <div className="about-six__testimonial-card" style={{ textAlign: "center", padding: "3rem 2rem" }}>
              <h3 style={{ margin: "0 0 8px", color: "#0b5230" }}>No Reviews Yet</h3>
              <p style={{ margin: "0 0 18px", color: "#64748b" }}>
                Be the first to share your experience with Utkal Property.
              </p>
              <button
                type="button"
                className="about-six__write-btn"
                onClick={() => setModalOpen(true)}
              >
                ✍ Write a Review
              </button>
            </div>
          ) : testimonials.length === 1 ? (
            <div className="about-six__card-stage">
              {renderCard(0, 0)}
            </div>
          ) : (
            <div className="about-six__card-stage">
              <div
                className={`about-six__slider-track ${
                  isSliding ? `is-sliding is-${slideDirection}` : ""
                }`}
                onTransitionEnd={handleSlideEnd}
              >
                {renderCard(activeIndex, 0)}
                {renderCard(incomingIndex, 1)}
              </div>
            </div>
          )}

          <div className="about-six__watermark"></div>
        </div>
      </div>

      {/* WRITE A REVIEW MODAL */}
      {modalOpen && (
        <div
          className="about-six__modal-overlay"
          onClick={() => !submitting && setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="about-six__modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="about-six__modal-head">
              <div>
                <h3>Write a Review</h3>
                <p>Share your experience with Utkal Property</p>
              </div>
              <button
                type="button"
                className="about-six__modal-close"
                onClick={() => !submitting && setModalOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {submitError && (
              <div className="about-six__alert is-error" role="alert">
                {submitError}
              </div>
            )}
            {submitSuccess && (
              <div className="about-six__alert is-success" role="status">
                {submitSuccess}
              </div>
            )}

            <form className="about-six__modal-form" onSubmit={handleReviewSubmit}>
              <div className="about-six__modal-row">
                <div className="about-six__modal-field">
                  <label htmlFor="ab-rev-name">Full Name *</label>
                  <input
                    id="ab-rev-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm((p) => ({ ...p, name: e.target.value }))}
                    disabled={submitting}
                  />
                </div>
                <div className="about-six__modal-field">
                  <label htmlFor="ab-rev-role">Role / Designation</label>
                  <input
                    id="ab-rev-role"
                    type="text"
                    placeholder="e.g. Home Buyer"
                    value={reviewForm.role}
                    onChange={(e) => setReviewForm((p) => ({ ...p, role: e.target.value }))}
                    disabled={submitting}
                  />
                </div>
              </div>

              <div className="about-six__modal-row">
                <div className="about-six__modal-field">
                  <label htmlFor="ab-rev-loc">Location</label>
                  <input
                    id="ab-rev-loc"
                    type="text"
                    placeholder="e.g. Bhubaneswar, Odisha"
                    value={reviewForm.location}
                    onChange={(e) => setReviewForm((p) => ({ ...p, location: e.target.value }))}
                    disabled={submitting}
                  />
                </div>
                <div className="about-six__modal-field">
                  <label>Rating</label>
                  <div className="about-six__modal-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={star <= reviewForm.rating ? "is-on" : ""}
                        onClick={() => setReviewForm((p) => ({ ...p, rating: star }))}
                        aria-label={`Rate ${star} stars`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="about-six__modal-field">
                <label htmlFor="ab-rev-photo">Photo (Optional)</label>
                <input
                  id="ab-rev-photo"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  disabled={submitting}
                />
              </div>

              <div className="about-six__modal-field">
                <label htmlFor="ab-rev-msg">Your Review *</label>
                <textarea
                  id="ab-rev-msg"
                  rows={4}
                  required
                  placeholder="Write your experience here..."
                  value={reviewForm.message}
                  onChange={(e) => setReviewForm((p) => ({ ...p, message: e.target.value }))}
                  disabled={submitting}
                />
              </div>

              <div className="about-six__modal-actions">
                <button
                  type="button"
                  className="about-six__modal-cancel"
                  onClick={() => !submitting && setModalOpen(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="about-six__write-btn"
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutSix;
