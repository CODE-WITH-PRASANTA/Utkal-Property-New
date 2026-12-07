import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./NewProjectsMain.css";

const ITEMS_PER_PAGE = 6;

const NewProjectsMain = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const fetchNewProjects = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_ENDPOINTS.PROPERTIES}?isNewProject=true&limit=100`);
        const json = await res.json();
        if (isMounted && json && json.success && Array.isArray(json.data)) {
          const active = json.data.filter(
            (p) => p.status !== "Draft" && !p.isDraft && p.status !== "Inactive"
          );
          setProjects(
            active.map((p) => {
              const areaVal = p.superArea || p.builtArea || p.plotArea || p.projectArea || "";
              const areaText = areaVal
                ? String(areaVal).toLowerCase().includes("sq")
                  ? areaVal
                  : `${areaVal} Sq.Ft.`
                : "Area on request";
              const bhkText = p.bedrooms
                ? String(p.bedrooms).toLowerCase().includes("bhk")
                  ? p.bedrooms
                  : `${p.bedrooms} BHK`
                : p.totalUnits || p.propertyType || "Property";

              return {
                id: p._id,
                slug: p.slug || p._id,
                title: p.title || "Untitled Project",
                location: p.location || "Odisha",
                bhk: bhkText,
                area: areaText,
                status: p.status || "Active",
                isFeatured: Boolean(p.isFeatured),
                isBestProperty: Boolean(p.isBestProperty),
                isNewProject: Boolean(p.isNewProject),
                image:
                  Array.isArray(p.images) && p.images.length > 0
                    ? getMediaUrl(p.images[0])
                    : "",
              };
            })
          );
        } else if (isMounted) {
          setProjects([]);
        }
      } catch (err) {
        console.error("Failed to load new projects:", err);
        if (isMounted) setProjects([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchNewProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(projects.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProjects = projects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleToggleFavorite = (e, projectId) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    );
  };

  const handleProjectClick = (project) => {
    navigate(`/properties/${project.slug}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages || pageNumber === currentPage)
      return;
    setCurrentPage(pageNumber);
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="NewProjectsMain-section" ref={sectionRef}>
      <div className="NewProjectsMain-container">
        {/* Header */}
        <header className="NewProjectsMain-header">
          <div className="NewProjectsMain-eyebrowWrap">
            <span className="NewProjectsMain-eyebrowLine" />
            <span className="NewProjectsMain-eyebrowText">LATEST PROJECTS</span>
            <span className="NewProjectsMain-eyebrowLine" />
          </div>
          <h2 className="NewProjectsMain-title">Latest Projects</h2>
          <p className="NewProjectsMain-subtitle">
            Discover our handpicked properties for your dream home.
          </p>
          <span className="NewProjectsMain-accentBar" />
        </header>

        {/* Grid */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "3rem 1rem", color: "#64748b" }}>
            Loading new projects...
          </div>
        ) : currentProjects.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3.5rem 1rem", color: "#64748b" }}>
            <h3 style={{ margin: "0 0 8px", color: "#0f172a" }}>No New Projects Found</h3>
            <p style={{ margin: 0 }}>New projects marked in the admin panel will appear here.</p>
          </div>
        ) : (
          <div className="NewProjectsMain-grid">
            {currentProjects.map((project) => {
              const isFav = favorites.includes(project.id);
              const isOngoing =
                project.status.toLowerCase() === "ongoing" ||
                project.status.toLowerCase() === "active" ||
                project.status.toLowerCase() === "ready to move";

              return (
                <article
                  key={project.id}
                  className="NewProjectsMain-card"
                  onClick={() => handleProjectClick(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleProjectClick(project);
                    }
                  }}
                >
                  {/* Image Wrapper */}
                  <div className="NewProjectsMain-imageWrap">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="NewProjectsMain-image"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="NewProjectsMain-image"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "#e2e8f0",
                          color: "#64748b",
                          fontWeight: 600,
                        }}
                      >
                        No Image
                      </div>
                    )}
                    <div className="NewProjectsMain-imageOverlay" />

                    <div
                      style={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        zIndex: 3,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 6,
                        maxWidth: "calc(100% - 64px)",
                      }}
                    >
                      <span
                        className={`NewProjectsMain-statusBadge ${
                          isOngoing
                            ? "NewProjectsMain-statusOngoing"
                            : "NewProjectsMain-statusUpcoming"
                        }`}
                        style={{ position: "static" }}
                      >
                        {project.status}
                      </span>
                      {project.isFeatured && (
                        <span
                          className="NewProjectsMain-statusBadge"
                          style={{ position: "static", background: "#eab308", color: "#0f172a" }}
                        >
                          FEATURED
                        </span>
                      )}
                      {project.isBestProperty && (
                        <span
                          className="NewProjectsMain-statusBadge"
                          style={{ position: "static", background: "#2563eb", color: "#ffffff" }}
                        >
                          BEST
                        </span>
                      )}
                      {project.isNewProject && (
                        <span
                          className="NewProjectsMain-statusBadge"
                          style={{ position: "static", background: "#059669", color: "#ffffff" }}
                        >
                          NEW
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`NewProjectsMain-favBtn ${
                        isFav ? "NewProjectsMain-favBtnActive" : ""
                      }`}
                      onClick={(e) => handleToggleFavorite(e, project.id)}
                      aria-label={
                        isFav ? "Remove from shortlist" : "Save to shortlist"
                      }
                    >
                      <svg
                        className="NewProjectsMain-favIcon"
                        viewBox="0 0 24 24"
                        fill={isFav ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="NewProjectsMain-cardBody">
                    <h3 className="NewProjectsMain-cardTitle">{project.title}</h3>

                    <div className="NewProjectsMain-location">
                      <svg
                        className="NewProjectsMain-metaIcon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>{project.location}</span>
                    </div>

                    <div className="NewProjectsMain-specs">
                      <div className="NewProjectsMain-specItem">
                        <svg
                          className="NewProjectsMain-metaIcon"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                          <path d="M9 22v-4h6v4" />
                          <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
                        </svg>
                        <span>{project.bhk}</span>
                      </div>

                      <div className="NewProjectsMain-specItem">
                        <svg
                          className="NewProjectsMain-metaIcon"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 3h6v6" />
                          <path d="M9 21H3v-6" />
                          <path d="M21 3l-7 7" />
                          <path d="M3 21l7-7" />
                        </svg>
                        <span>{project.area}</span>
                      </div>
                    </div>

                    <div className="NewProjectsMain-cardFooter">
                      <button
                        type="button"
                        className="NewProjectsMain-detailsBtn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectClick(project);
                        }}
                      >
                        <span className="NewProjectsMain-detailsBtnText">
                          View Details
                        </span>
                        <svg
                          className="NewProjectsMain-arrowIcon"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {projects.length > ITEMS_PER_PAGE && (
          <nav
            className="NewProjectsMain-pagination"
            aria-label="Projects pagination"
          >
            <button
              type="button"
              className="NewProjectsMain-pageBtn NewProjectsMain-pageNavBtn"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <svg
                className="NewProjectsMain-pageArrowIcon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNum = index + 1;
              const isActive = pageNum === currentPage;

              return (
                <button
                  key={pageNum}
                  type="button"
                  className={`NewProjectsMain-pageBtn ${
                    isActive ? "NewProjectsMain-pageBtnActive" : ""
                  }`}
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={isActive ? "page" : undefined}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              className="NewProjectsMain-pageBtn NewProjectsMain-pageNavBtn"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <svg
                className="NewProjectsMain-pageArrowIcon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </nav>
        )}
      </div>
    </section>
  );
};

export default NewProjectsMain;
