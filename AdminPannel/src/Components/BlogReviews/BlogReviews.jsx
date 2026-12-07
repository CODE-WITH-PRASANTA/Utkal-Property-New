import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  FiSearch,
  FiCheckCircle,
  FiClock,
  FiTrash2,
  FiMessageSquare,
  FiRefreshCw,
  FiLayers,
} from "react-icons/fi";
import { API_ENDPOINTS } from "../../config/api";
import "./BlogReviews.css";

const BlogReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(API_ENDPOINTS.BLOG_REVIEWS);
      const json = await res.json();
      if (json && json.success && Array.isArray(json.data)) {
        setReviews(json.data);
      } else {
        setReviews([]);
      }
    } catch (err) {
      console.error("Failed to fetch blog reviews:", err);
      showToast("Failed to load blog comments");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleToggleStatus = async (review) => {
    const nextStatus = review.status === "Published" ? "Draft" : "Published";
    try {
      const res = await fetch(`${API_ENDPOINTS.BLOG_REVIEWS}/${review._id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const json = await res.json();
      if (json && json.success) {
        setReviews((prev) =>
          prev.map((r) => (r._id === review._id ? { ...r, status: nextStatus } : r))
        );
        showToast(
          nextStatus === "Published"
            ? `Comment by ${review.name} is now Published on "${review.blogTitle || "the blog"}".`
            : `Comment by ${review.name} moved to Draft.`
        );
      } else {
        showToast(json?.message || "Failed to update comment status");
      }
    } catch (err) {
      console.error("Error toggling comment status:", err);
      showToast("Network error while updating status");
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete the comment by "${name}"?`)) {
      return;
    }
    try {
      const res = await fetch(`${API_ENDPOINTS.BLOG_REVIEWS}/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json && json.success) {
        setReviews((prev) => prev.filter((r) => r._id !== id));
        showToast(`Comment by ${name} deleted successfully.`);
      } else {
        showToast(json?.message || "Failed to delete comment");
      }
    } catch (err) {
      console.error("Error deleting comment:", err);
      showToast("Network error while deleting comment");
    }
  };

  const stats = useMemo(() => {
    const total = reviews.length;
    const published = reviews.filter((r) => r.status === "Published").length;
    const draft = reviews.filter((r) => r.status === "Draft").length;
    return { total, published, draft };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.blogTitle && r.blogTitle.toLowerCase().includes(q)) ||
        (r.blogSlug && r.blogSlug.toLowerCase().includes(q)) ||
        (r.message && r.message.toLowerCase().includes(q));

      const matchStatus = statusFilter === "All" || r.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [reviews, search, statusFilter]);

  const formatDate = (iso) => {
    if (!iso) return "-";
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="br-wrap">
      {toast && <div className="br-toast">{toast}</div>}

      <div className="br-header">
        <div>
          <h1 className="br-title">Blog Review & Comments</h1>
          <p className="br-subtitle">
            Approve or manage reader comments before they appear live on blog articles.
          </p>
        </div>

        <button
          type="button"
          className="br-refresh-btn"
          onClick={fetchReviews}
        >
          <FiRefreshCw size={15} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="br-stats">
        <div className="br-stat-card">
          <div className="br-stat-icon total">
            <FiLayers />
          </div>
          <div>
            <div className="br-stat-num">{stats.total}</div>
            <div className="br-stat-label">Total Comments</div>
          </div>
        </div>

        <div className="br-stat-card">
          <div className="br-stat-icon published">
            <FiCheckCircle />
          </div>
          <div>
            <div className="br-stat-num">{stats.published}</div>
            <div className="br-stat-label">Published on Blog</div>
          </div>
        </div>

        <div className="br-stat-card">
          <div className="br-stat-icon draft">
            <FiClock />
          </div>
          <div>
            <div className="br-stat-num">{stats.draft}</div>
            <div className="br-stat-label">Draft / Pending Approval</div>
          </div>
        </div>
      </div>

      <div className="br-card">
        <div className="br-filter-bar">
          <div className="br-search-box">
            <FiSearch color="#94a3b8" />
            <input
              type="text"
              placeholder="Search by reader name, blog title, or comment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="br-filter-actions">
            <select
              className="br-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Draft">Draft (Pending)</option>
              <option value="Published">Published (Live)</option>
            </select>
          </div>
        </div>

        <div className="br-table-wrap">
          {loading ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "#64748b" }}>
              Loading blog comments...
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="br-empty">
              <FiMessageSquare size={36} color="#94a3b8" style={{ marginBottom: 12 }} />
              <h3>No Blog Comments Found</h3>
              <p>
                {reviews.length === 0
                  ? "When readers submit comments on blog detail pages, they will appear here as Drafts."
                  : "No comments match your search or filter criteria."}
              </p>
            </div>
          ) : (
            <table className="br-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Blog Article</th>
                  <th>Reader</th>
                  <th>Comment</th>
                  <th>Submitted On</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredReviews.map((r, i) => {
                  const initial = r.name ? r.name.charAt(0).toUpperCase() : "U";
                  const isPub = r.status === "Published";

                  return (
                    <tr key={r._id}>
                      <td style={{ color: "#94a3b8", fontWeight: 600 }}>{i + 1}</td>

                      <td className="br-blog-info">
                        <h4>{r.blogTitle || "Blog Post"}</h4>
                        <span className="br-blog-badge">/{r.blogSlug}</span>
                      </td>

                      <td>
                        <div className="br-reviewer">
                          <div className="br-avatar">{initial}</div>
                          <div>
                            <div className="br-reviewer-name">{r.name}</div>
                          </div>
                        </div>
                      </td>

                      <td>
                        <p className="br-comment">"{r.message}"</p>
                      </td>

                      <td style={{ whiteSpace: "nowrap", color: "#64748b" }}>
                        {formatDate(r.createdAt)}
                      </td>

                      <td>
                        <button
                          type="button"
                          className={`br-toggle ${isPub ? "is-active" : ""}`}
                          onClick={() => handleToggleStatus(r)}
                          title={isPub ? "Published (Click to Move to Draft)" : "Draft (Click to Publish Live)"}
                          aria-label="Toggle Comment Status"
                        >
                          <span className="br-toggle-track">
                            <span className="br-toggle-thumb" />
                          </span>
                          <span className="br-toggle-label">
                            {isPub ? "Published" : "Draft"}
                          </span>
                        </button>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="br-del-btn"
                          onClick={() => handleDelete(r._id, r.name)}
                          title="Delete Comment"
                        >
                          <FiTrash2 size={16} />
                        </button>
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

export default BlogReviews;
