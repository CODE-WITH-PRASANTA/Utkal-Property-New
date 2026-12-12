import React, { useEffect, useRef, useState } from "react";
import {
  FiUploadCloud,
  FiTrash2,
  FiEdit2,
  FiImage,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./BrandsPosting.css";

const BrandsPosting = () => {
  const fileInputRef = useRef(null);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [editingBrand, setEditingBrand] = useState(null);
  const [status, setStatus] = useState("Active");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_ENDPOINTS.BRANDS);
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setBrands(data.data);
      } else {
        setBrands([]);
      }
    } catch (err) {
      console.error("Failed to fetch brands:", err);
      setError("Failed to load brand logos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const resetForm = () => {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl("");
    setEditingBrand(null);
    setStatus("Active");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setError("");
    setSuccessMsg("");
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG, JPG, WEBP, SVG).");
      return;
    }

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleEdit = (brand) => {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setError("");
    setSuccessMsg("");
    setEditingBrand(brand);
    setSelectedFile(null);
    setPreviewUrl(getMediaUrl(brand.logo));
    setStatus(brand.status || "Active");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingBrand && !selectedFile) {
      setError("Please select a brand logo image to upload.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccessMsg("");

      const formData = new FormData();
      if (selectedFile) {
        formData.append("logo", selectedFile);
      }
      if (editingBrand) {
        formData.append("status", status);
      }

      const url = editingBrand
        ? `${API_ENDPOINTS.BRANDS}/${editingBrand._id}`
        : API_ENDPOINTS.BRANDS;
      const method = editingBrand ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(
          data.message || (editingBrand ? "Failed to update brand" : "Failed to upload brand logo")
        );
      }

      setSuccessMsg(
        editingBrand ? "Brand logo updated successfully." : "Brand logo uploaded successfully."
      );
      resetForm();
      fetchBrands();
    } catch (err) {
      setError(err.message || "Error saving brand logo.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this brand logo?")) return;
    try {
      const res = await fetch(`${API_ENDPOINTS.BRANDS}/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete brand logo");
      }
      setBrands((prev) => prev.filter((item) => item._id !== id));
      if (editingBrand?._id === id) {
        resetForm();
      }
    } catch (err) {
      setError(err.message || "Error deleting brand logo.");
    }
  };

  return (
    <div className="brands-page">
      <div className="brands-header">
        <div>
          <h2>Brands Posting</h2>
          <p>Upload and manage partner &amp; brand logos displayed on the About Us and Contact pages.</p>
        </div>
        <span className="brands-count-badge">
          <FiImage /> {brands.length} {brands.length === 1 ? "Logo" : "Logos"}
        </span>
      </div>

      <div className="brands-split-layout">
        {/* LEFT: Upload / Edit Form */}
        <form className="brands-upload-card" onSubmit={handleSubmit}>
          <div className="brands-card-title-row">
            <h3>{editingBrand ? "Edit Brand Logo" : "Upload Brand Logo"}</h3>
            {editingBrand && (
              <button
                type="button"
                className="brands-cancel-edit-btn"
                onClick={resetForm}
              >
                <FiX /> Cancel
              </button>
            )}
          </div>

          <label className="brands-dropzone" htmlFor="brandLogoInput">
            <input
              ref={fileInputRef}
              id="brandLogoInput"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />

            {previewUrl ? (
              <div className="brands-preview-wrap">
                <img
                  src={previewUrl}
                  alt="Selected brand logo preview"
                  className="brands-preview-img"
                />
                <button
                  type="button"
                  className="brands-clear-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    if (editingBrand) {
                      setSelectedFile(null);
                      setPreviewUrl("");
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    } else {
                      resetForm();
                    }
                  }}
                  title="Remove selected logo"
                >
                  <FiX />
                </button>
              </div>
            ) : (
              <div className="brands-dropzone-empty">
                <div className="brands-upload-icon">
                  <FiUploadCloud />
                </div>
                <span className="brands-dropzone-title">
                  {editingBrand ? "Click to replace brand logo" : "Click to upload brand logo"}
                </span>
                <span className="brands-dropzone-sub">PNG, JPG, WEBP or SVG (Max 10 MB)</span>
              </div>
            )}
          </label>

          {editingBrand && (
            <div className="brands-status-row">
              <label htmlFor="brandStatusSelect">Visibility Status</label>
              <select
                id="brandStatusSelect"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          )}

          {error && <div className="brands-alert brands-alert-error">{error}</div>}
          {successMsg && (
            <div className="brands-alert brands-alert-success">
              <FiCheckCircle /> {successMsg}
            </div>
          )}

          <div className="brands-upload-actions">
            <button
              type="submit"
              className="brands-submit-btn"
              disabled={submitting || (!editingBrand && !selectedFile)}
            >
              <FiUploadCloud />
              {submitting
                ? editingBrand
                  ? "Updating..."
                  : "Uploading..."
                : editingBrand
                  ? "Update Logo"
                  : "Upload Logo"}
            </button>
          </div>
        </form>

        {/* RIGHT: Uploaded Brand Logos List */}
        <div className="brands-list-card">
          <div className="brands-list-header">
            <h3>Uploaded Brand Logos</h3>
          </div>

          {loading ? (
            <div className="brands-empty-state">Loading brand logos...</div>
          ) : brands.length === 0 ? (
            <div className="brands-empty-state">
              No brand logos uploaded yet. Upload your first logo on the left.
            </div>
          ) : (
            <div className="brands-grid">
              {brands.map((brand) => (
                <div
                  className={`brand-item-card ${
                    editingBrand?._id === brand._id ? "is-editing" : ""
                  }`}
                  key={brand._id}
                >
                  <div className="brand-item-logo-wrap">
                    <img
                      src={getMediaUrl(brand.logo)}
                      alt="Brand logo"
                      loading="lazy"
                    />
                    <span
                      className={`brand-status-pill ${
                        brand.status === "Inactive" ? "is-inactive" : "is-active"
                      }`}
                    >
                      {brand.status || "Active"}
                    </span>
                  </div>
                  <div className="brand-item-footer">
                    <span className="brand-item-date">
                      {brand.createdAt
                        ? new Date(brand.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "Uploaded"}
                    </span>
                    <div className="brand-item-actions">
                      <button
                        type="button"
                        className="brand-edit-btn"
                        onClick={() => handleEdit(brand)}
                        title="Edit brand logo"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        type="button"
                        className="brand-delete-btn"
                        onClick={() => handleDelete(brand._id)}
                        title="Delete brand logo"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandsPosting;
