import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./NewProjectsMain.css";

import project1 from "../../assets/project-1.jpg";
import project2 from "../../assets/project-2.jpg";
import project3 from "../../assets/project-3.jpg";
import project4 from "../../assets/project-4.jpg";
import project5 from "../../assets/project-5.jpg";
import project6 from "../../assets/project-6.jpg";

const PROJECTS_DATA = [
  // Page 1
  {
    id: 1,
    slug: "utkal-residency",
    title: "Utkal Residency",
    location: "Bhubaneswar, Odisha",
    bhk: "2 & 3 BHK",
    area: "950 – 1450 Sq.Ft.",
    status: "Ongoing",
    image: project1,
  },
  {
    id: 2,
    slug: "utkal-greens",
    title: "Utkal Greens",
    location: "Puri, Odisha",
    bhk: "3 & 4 BHK",
    area: "1200 – 2200 Sq.Ft.",
    status: "Upcoming",
    image: project2,
  },
  {
    id: 3,
    slug: "utkal-vista",
    title: "Utkal Vista",
    location: "Cuttack, Odisha",
    bhk: "2 & 3 BHK",
    area: "900 – 1300 Sq.Ft.",
    status: "Ongoing",
    image: project3,
  },
  {
    id: 4,
    slug: "utkal-enclave",
    title: "Utkal Enclave",
    location: "Bhubaneswar, Odisha",
    bhk: "2 & 3 BHK",
    area: "800 – 1200 Sq.Ft.",
    status: "Upcoming",
    image: project4,
  },
  {
    id: 5,
    slug: "utkal-harmony",
    title: "Utkal Harmony",
    location: "Puri, Odisha",
    bhk: "3 & 4 BHK",
    area: "1100 – 1900 Sq.Ft.",
    status: "Ongoing",
    image: project5,
  },
  {
    id: 6,
    slug: "utkal-serenity",
    title: "Utkal Serenity",
    location: "Cuttack, Odisha",
    bhk: "2 & 3 BHK",
    area: "850 – 1250 Sq.Ft.",
    status: "Upcoming",
    image: project6,
  },
  // Page 2
  {
    id: 7,
    slug: "utkal-crest",
    title: "Utkal Crest",
    location: "Patia, Bhubaneswar",
    bhk: "3 & 4 BHK",
    area: "1350 – 2100 Sq.Ft.",
    status: "Ongoing",
    image: project2,
  },
  {
    id: 8,
    slug: "utkal-meadows",
    title: "Utkal Meadows",
    location: "Khandagiri, Bhubaneswar",
    bhk: "2 & 3 BHK",
    area: "980 – 1520 Sq.Ft.",
    status: "Upcoming",
    image: project4,
  },
  {
    id: 9,
    slug: "utkal-horizon",
    title: "Utkal Horizon",
    location: "CDA, Cuttack",
    bhk: "2 & 3 BHK",
    area: "920 – 1380 Sq.Ft.",
    status: "Ongoing",
    image: project6,
  },
  {
    id: 10,
    slug: "utkal-palm-grove",
    title: "Utkal Palm Grove",
    location: "Marine Drive, Puri",
    bhk: "3 BHK",
    area: "1400 – 1850 Sq.Ft.",
    status: "Upcoming",
    image: project1,
  },
  {
    id: 11,
    slug: "utkal-signature",
    title: "Utkal Signature",
    location: "Kalinga Nagar, Bhubaneswar",
    bhk: "2 & 3 BHK",
    area: "1050 – 1600 Sq.Ft.",
    status: "Ongoing",
    image: project3,
  },
  {
    id: 12,
    slug: "utkal-altura",
    title: "Utkal Altura",
    location: "Hanspal, Bhubaneswar",
    bhk: "3 & 4 BHK",
    area: "1500 – 2400 Sq.Ft.",
    status: "Upcoming",
    image: project5,
  },
  // Page 3
  {
    id: 13,
    slug: "utkal-haven",
    title: "Utkal Haven",
    location: "Pahala, Bhubaneswar",
    bhk: "2 & 3 BHK",
    area: "940 – 1410 Sq.Ft.",
    status: "Ongoing",
    image: project5,
  },
  {
    id: 14,
    slug: "utkal-crown",
    title: "Utkal Crown",
    location: "Nayapalli, Bhubaneswar",
    bhk: "3 & 4 BHK",
    area: "1450 – 2300 Sq.Ft.",
    status: "Upcoming",
    image: project3,
  },
  {
    id: 15,
    slug: "utkal-orchard",
    title: "Utkal Orchard",
    location: "Trisulia, Cuttack",
    bhk: "2 & 3 BHK",
    area: "880 – 1290 Sq.Ft.",
    status: "Ongoing",
    image: project1,
  },
  {
    id: 16,
    slug: "utkal-bayview",
    title: "Utkal Bayview",
    location: "Puri, Odisha",
    bhk: "2 & 3 BHK",
    area: "1020 – 1580 Sq.Ft.",
    status: "Upcoming",
    image: project6,
  },
  {
    id: 17,
    slug: "utkal-elanza",
    title: "Utkal Elanza",
    location: "Raghunathpur, Bhubaneswar",
    bhk: "3 BHK",
    area: "1320 – 1760 Sq.Ft.",
    status: "Ongoing",
    image: project4,
  },
  {
    id: 18,
    slug: "utkal-solitaire",
    title: "Utkal Solitaire",
    location: "Jaydev Vihar, Bhubaneswar",
    bhk: "3 & 4 BHK",
    area: "1600 – 2500 Sq.Ft.",
    status: "Upcoming",
    image: project2,
  },
];

const ITEMS_PER_PAGE = 6;

const NewProjectsMain = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState([]);

  const totalPages = Math.ceil(PROJECTS_DATA.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProjects = PROJECTS_DATA.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleToggleFavorite = (e, projectId) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(projectId)
        ? prev.filter((id) => id !== projectId)
        : [...prev, projectId]
    );
  };

  const handleProjectClick = (project) => {
    navigate(`/project/${project.slug}`, { state: { project } });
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

        {/* 6-Card Grid */}
        <div className="NewProjectsMain-grid">
          {currentProjects.map((project) => {
            const isFav = favorites.includes(project.id);
            const isOngoing = project.status.toLowerCase() === "ongoing";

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
                  <img
                    src={project.image}
                    alt={project.title}
                    className="NewProjectsMain-image"
                    loading="lazy"
                  />
                  <div className="NewProjectsMain-imageOverlay" />

                  <span
                    className={`NewProjectsMain-statusBadge ${
                      isOngoing
                        ? "NewProjectsMain-statusOngoing"
                        : "NewProjectsMain-statusUpcoming"
                    }`}
                  >
                    {project.status}
                  </span>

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

        {/* Pagination */}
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
      </div>
    </section>
  );
};

export default NewProjectsMain;