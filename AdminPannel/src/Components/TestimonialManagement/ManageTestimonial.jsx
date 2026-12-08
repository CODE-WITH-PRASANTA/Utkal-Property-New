import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiCheckCircle,
  FiClock,
  FiTrash2,
  FiEdit2,
  FiPlus,
  FiRefreshCw,
  FiLayers,
  FiMessageSquare,
} from "react-icons/fi";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./Testimonial.css";

const ManageTestimonial = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [toast, setToast] = useState(null);

  const showToast = (msg, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchTestimonials = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(API_ENDPOINTS.TESTIMONIALS);
      const json = await res.json();
      if (json && json.success && Array.isArray(json.data)) {
        setItems(json.data);
      } else {
        setItems([]);
      }
    } catch (err) {
      console.error("Failed to fetch testimonials:", err);
      showToast("Failed to load testimonials", true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  const handleToggleStatus = async (item) => {
    const nextStatus = item.status === "Published" ? "Draft" : "Published";
    try {
      const res = await fetch(`${API_ENDPOINTS.TESTIMONIALS}/${item._id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const json = await res.json();
      if (json && json.success) {
        setItems((prev) =>
          prev.map((t) => (t._id === item._id ? { ...t, status: nextStatus } : t))
        );
        showToast(
          nextStatus === "Published"
            ? `"${item.name}" testimonial is now Published on About page.`
            : `"${item.name}" testimonial moved to Draft.`
        );
      } else {
        showToast(json?.message || "Failed to update status", true);
      }
    } catch {
      showToast("Network error while updating status", true);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete testimonial by "${name}"?`)) return;
    try {
      const res = await fetch(`${API_ENDPOINTS.TESTIMONIALS}/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json && json.success) {
        setItems((prev) => prev.filter((t) => t._id !== id));
        showToast(`Testimonial by ${name} deleted.`);
      } else {
        showToast(json?.message || "Failed to delete testimonial", true);
      }
    } catch {
      showToast("Network error while deleting", true);
    }
  };

  const stats = useMemo(() => {
    const total = items.length;
    const published = items.filter((t) => t.status === "Published").length;
    const draft = items.filter((t) => t.status === "Draft").length;
    return { total, published, draft };
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((t) => {
      const matchSearch =
        !q ||
        (t.name && t.name.toLowerCase().includes(q)) ||
        (t.role && t.role.toLowerCase().includes(q)) ||
        (t.location && t.location.toLowerCase().includes(q)) ||
        (t.message && t.message.toLowerCase().includes(q));
      const matchStatus = statusFilter === "All" || t.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [items, search, statusFilter]);

  const formatDate = (iso) =>
    iso
      ? new Date(iso).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-";

  return (
    <div className="tm-wrap">
      {toast && (
        <div className={`tm-toast ${toast.isError ? "is-error" : ""}`}>
          {toast.msg}
        </div>
      )}

      <div className="tm-header">
        <div>
          <h1 className="tm-title">Manage Testimonials</h1>
          <p className="tm-subtitle">
            Review, edit, and publish client testimonials shown on the About page.
          </p>
        </div>

        <div className="tm-header-actions">
          <button type="button" className="tm-btn" onClick={fetchTestimonials}>
            <FiRefreshCw size={15} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            className="tm-btn tm-btn--primary"
            onClick={() => navigate("/testimonial/add")}
          >
            <FiPlus size={16} />
            <span>Add Testimonial</span>
          </button>
        </div>
      </div>

      <div className="tm-stats">
        <div className="tm-stat-card">
          <div className="tm-stat-icon total">
            <FiLayers />
          </div>
          <div>
            <div className="tm-stat-num">{stats.total}</div>
            <div className="tm-stat-label">Total Testimonials</div>
          </div>
        </div>

        <div className="tm-stat-card">
          <div className="tm-stat-icon published">
            <FiCheckCircle />
          </div>
          <div>
            <div className="tm-stat-num">{stats.published}</div>
            <div className="tm-stat-label">Published (Live)</div>
          </div>
        </div>

        <div className="tm-stat-card">
          <div className="tm-stat-icon draft">
            <FiClock />
          </div>
          <div>
            <div className="tm-stat-num">{stats.draft}</div>
            <div className="tm-stat-label">Draft / Pending Approval</div>
          </div>
        </div>
      </div>

      <div className="tm-card">
        <div className="tm-filter-bar">
          <div className="tm-search-box">
            <FiSearch color="#94a3b8" />
            <input
              type="text"
              placeholder="Search by name, role, location, or review..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="tm-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Draft">Draft (Pending)</option>
            <option value="Published">Published (Live)</option>
          </select>
        </div>

        <div className="tm-table-wrap">
          {loading ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "#64748b" }}>
              Loading testimonials...
            </div>
          ) : filtered.length === 0 ? (
            <div className="tm-empty">
              <FiMessageSquare size={36} color="#94a3b8" style={{ marginBottom: 12 }} />
              <h3>No Testimonials Found</h3>
              <p>
                {items.length === 0
                  ? "Reviews submitted from the About page will appear here as Drafts."
                  : "No testimonials match your search or filter."}
              </p>
            </div>
          ) : (
            <table className="tm-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Client</th>
                  <th>Rating</th>
                  <th>Review</th>
                  <th>Submitted On</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => {
                  const isPub = t.status === "Published";
                  const imgSrc = t.image ? getMediaUrl(t.image) : "";
                  return (
                    <tr key={t._id}>
                      <td style={{ color: "#94a3b8", fontWeight: 600 }}>{i + 1}</td>
                      <td>
                        <div className="tm-person">
                          {imgSrc ? (
                            <img src={imgSrc} alt={t.name} className="tm-avatar" />
                          ) : (
                            <div className="tm-avatar">
                              {t.name ? t.name.charAt(0).toUpperCase() : "U"}
                            </div>
                          )}
                          <div>
                            <div className="tm-person-name">{t.name}</div>
                            {(t.role || t.location) && (
                              <div className="tm-person-meta">
                                {[t.role, t.location].filter(Boolean).join(" • ")}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="tm-stars">
                          {"★".repeat(t.rating || 5)}
                        </div>
                      </td>
                      <td>
                        <p className="tm-message">"{t.message}"</p>
                      </td>
                      <td style={{ whiteSpace: "nowrap", color: "#64748b" }}>
                        {formatDate(t.createdAt)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`tm-toggle ${isPub ? "is-active" : ""}`}
                          onClick={() => handleToggleStatus(t)}
                          title={isPub ? "Published (Click to Draft)" : "Draft (Click to Publish)"}
                        >
                          <span className="tm-toggle-track">
                            <span className="tm-toggle-thumb" />
                          </span>
                          <span className="tm-toggle-label">
                            {isPub ? "Published" : "Draft"}
                          </span>
                        </button>
                      </td>
                      <td>
                        <div className="tm-actions">
                          <button
                            type="button"
                            className="tm-icon-btn tm-icon-btn--edit"
                            title="Edit Testimonial"
                            onClick={() => navigate(`/testimonial/edit/${t._id}`)}
                          >
                            <FiEdit2 size={15} />
                          </button>
                          <button
                            type="button"
                            className="tm-icon-btn tm-icon-btn--del"
                            title="Delete Testimonial"
                            onClick={() => handleDelete(t._id, t.name)}
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageTestimonial;
