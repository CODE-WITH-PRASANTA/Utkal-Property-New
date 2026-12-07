import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiSave, FiUpload, FiX } from "react-icons/fi";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./Testimonial.css";

const AddTestimonial = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    role: "",
    location: "",
    rating: 5,
    status: "Published",
    message: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [existingImage, setExistingImage] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (!isEdit) return;
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_ENDPOINTS.TESTIMONIALS}/${id}`);
        const json = await res.json();
        if (cancelled) return;
        if (!res.ok || !json?.success || !json?.data) {
          showToast(json?.message || "Failed to load testimonial", true);
          return;
        }
        const d = json.data;
        setForm({
          name: d.name || "",
          role: d.role || "",
          location: d.location || "",
          rating: d.rating || 5,
          status: d.status || "Draft",
          message: d.message || "",
        });
        if (d.image) {
          setExistingImage(d.image);
          setImagePreview(getMediaUrl(d.image));
        }
      } catch {
        showToast("Network error while loading testimonial", true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit]);

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removePhoto = () => {
    setImageFile(null);
    setImagePreview("");
    setExistingImage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!form.name.trim() || !form.message.trim()) {
      showToast("Name and review message are required.", true);
      return;
    }

    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("name", form.name.trim());
      fd.append("role", form.role.trim());
      fd.append("location", form.location.trim());
      fd.append("rating", String(form.rating));
      fd.append("status", form.status);
      fd.append("message", form.message.trim());
      if (isEdit) {
        fd.append("existingImage", existingImage);
      }
      if (imageFile) {
        fd.append("image", imageFile);
      }

      const url = isEdit
        ? `${API_ENDPOINTS.TESTIMONIALS}/${id}`
        : API_ENDPOINTS.TESTIMONIALS;
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, { method, body: fd });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        throw new Error(json?.message || "Failed to save testimonial");
      }

      showToast(isEdit ? "Testimonial updated!" : "Testimonial added!");
      setTimeout(() => navigate("/testimonial"), 700);
    } catch (err) {
      showToast(err.message || "Failed to save testimonial", true);
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="tm-wrap">
        <div className="tm-form-card" style={{ textAlign: "center", padding: "3rem", color: "#64748b" }}>
          Loading testimonial...
        </div>
      </div>
    );
  }

  return (
    <div className="tm-wrap">
      {toast && (
        <div className={`tm-toast ${toast.isError ? "is-error" : ""}`}>
          {toast.msg}
        </div>
      )}

      <div className="tm-header">
        <div>
          <h1 className="tm-title">{isEdit ? "Edit Testimonial" : "Add Testimonial"}</h1>
          <p className="tm-subtitle">
            {isEdit
              ? "Update testimonial details and status."
              : "Add a new client testimonial to showcase on the About page."}
          </p>
        </div>

        <button type="button" className="tm-btn" onClick={() => navigate("/testimonial")}>
          <FiArrowLeft size={16} />
          <span>Back to Manage</span>
        </button>
      </div>

      <form className="tm-form-card" onSubmit={handleSubmit}>
        <div className="tm-form-grid">
          <div className="tm-field">
            <label htmlFor="tm-name">Client Name *</label>
            <input
              id="tm-name"
              type="text"
              required
              placeholder="e.g. Subham Mohanty"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
          </div>

          <div className="tm-field">
            <label htmlFor="tm-role">Role / Designation</label>
            <input
              id="tm-role"
              type="text"
              placeholder="e.g. Home Buyer"
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
            />
          </div>

          <div className="tm-field">
            <label htmlFor="tm-location">Location</label>
            <input
              id="tm-location"
              type="text"
              placeholder="e.g. Bhubaneswar, Odisha"
              value={form.location}
              onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
            />
          </div>

          <div className="tm-field">
            <label htmlFor="tm-status">Status</label>
            <select
              id="tm-status"
              value={form.status}
              onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="tm-field">
          <label>Rating</label>
          <div className="tm-star-picker">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`tm-star-btn ${star <= form.rating ? "is-on" : ""}`}
                onClick={() => setForm((p) => ({ ...p, rating: star }))}
                aria-label={`Rate ${star} stars`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="tm-field">
          <label>Client Photo (Optional)</label>
          <div className="tm-photo-row">
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="tm-photo-preview" />
            )}
            <button
              type="button"
              className="tm-btn"
              onClick={() => fileRef.current?.click()}
            >
              <FiUpload size={15} />
              <span>{imagePreview ? "Change Photo" : "Upload Photo"}</span>
            </button>
            {imagePreview && (
              <button type="button" className="tm-btn" onClick={removePhoto}>
                <FiX size={15} />
                <span>Remove</span>
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={handlePhoto}
            />
          </div>
        </div>

        <div className="tm-field">
          <label htmlFor="tm-msg">Review Message *</label>
          <textarea
            id="tm-msg"
            rows={4}
            required
            placeholder="Write the client testimonial..."
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <button
            type="button"
            className="tm-btn"
            onClick={() => navigate("/testimonial")}
          >
            Cancel
          </button>
          <button type="submit" className="tm-btn tm-btn--primary" disabled={busy}>
            <FiSave size={16} />
            <span>{busy ? "Saving..." : isEdit ? "Update Testimonial" : "Save Testimonial"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTestimonial;
