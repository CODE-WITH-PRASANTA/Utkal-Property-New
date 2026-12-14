import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiHome,
  FiMapPin,
  FiCalendar,
  FiUploadCloud,
  FiFileText,
  FiPlus,
  FiTrash2,
  FiCheck,
  FiArrowLeft,
  FiUser,
  FiUsers,
  FiCheckCircle,
  FiDroplet,
  FiZap,
  FiArrowUp,
  FiShield,
  FiWifi,
  FiPhone,
  FiSun,
  FiWind,
  FiLock,
  FiGrid,
} from "react-icons/fi";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./AddRent.css";

const RENT_PROPERTY_TYPES = [
  "Apartment / Flat",
  "Independent House",
  "Villa",
  "PG / Hostel",
  "Room",
  "Commercial Office",
  "Shop / Showroom",
  "Warehouse",
  "Land",
  "Other",
];

const BHK_OPTIONS = [
  "Studio / 1 RK",
  "1 BHK",
  "2 BHK",
  "2.5 BHK",
  "3 BHK",
  "3.5 BHK",
  "4 BHK",
  "4+ BHK",
];

const COUNT_OPTIONS = ["1", "2", "3", "4+"];
const BALCONY_OPTIONS = ["0", "1", "2", "3", "4+"];
const FURNISHING_OPTIONS = ["Unfurnished", "Semi-Furnished", "Fully Furnished"];
const MAINTENANCE_TYPES = ["Included in Rent", "Extra", "Not Applicable"];
const LEASE_DURATIONS = ["6 Months", "11 Months", "1 Year", "2 Years", "3+ Years", "Flexible"];
const NOTICE_PERIODS = ["15 Days", "1 Month", "2 Months", "3 Months", "None"];
const TENANT_TYPES = [
  "Family",
  "Bachelors",
  "Students",
  "Working Professionals",
  "Any Suitable Tenant",
];
const PET_POLICIES = ["Pets Allowed", "Not Allowed", "Discuss"];
const STATUSES = ["Available", "Request", "Rented", "In Review"];

const RENT_AMENITIES = [
  { k: "24/7 Water Supply", i: <FiDroplet /> },
  { k: "Power Backup", i: <FiZap /> },
  { k: "Lift", i: <FiArrowUp /> },
  { k: "Reserved Parking", i: <FiGrid /> },
  { k: "Swimming Pool", i: <FiDroplet /> },
  { k: "Gymnasium", i: <FiZap /> },
  { k: "Security / CCTV", i: <FiShield /> },
  { k: "Gated Community", i: <FiLock /> },
  { k: "Children's Play Area", i: <FiUsers /> },
  { k: "Garden", i: <FiSun /> },
  { k: "Clubhouse", i: <FiCheckCircle /> },
  { k: "Air Conditioning", i: <FiWind /> },
  { k: "Modular Kitchen", i: <FiHome /> },
  { k: "Wardrobe", i: <FiGrid /> },
  { k: "Geyser", i: <FiSun /> },
  { k: "Wi-Fi", i: <FiWifi /> },
  { k: "Intercom", i: <FiPhone /> },
  { k: "Balcony", i: <FiHome /> },
  { k: "Visitor Parking", i: <FiGrid /> },
  { k: "Fire Safety", i: <FiShield /> },
];

const INITIAL_STATE = {
  title: "",
  location: "",
  propertyType: "",
  availableFrom: "",
  description: "",
  bhkConfig: "",
  bathrooms: "",
  balconies: "",
  totalFloors: "",
  propertyFloor: "",
  carpetArea: "",
  builtUpArea: "",
  furnishingStatus: "",
  monthlyRent: "",
  securityDeposit: "",
  maintenanceCharges: "",
  maintenanceType: "",
  preferredLeaseDuration: "",
  noticePeriod: "",
  preferredTenantType: "Any Suitable Tenant",
  petPolicy: "Not Allowed",
  amenities: [],
  youtubeUrl: "",
  nearbyPlaces: [
    { name: "", distance: "" },
    { name: "", distance: "" },
  ],
  ownerName: "",
  mobile: "",
  email: "",
  ownerRole: "Owner",
  status: "Available",
  tenant: "",
};

const AddRent = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_STATE);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [existingFloorPlans, setExistingFloorPlans] = useState([]);
  const [newFloorPlans, setNewFloorPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const imgRef = useRef(null);
  const fpRef = useRef(null);

  useEffect(() => {
    if (!isEdit) return;
    let active = true;
    const loadRent = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_ENDPOINTS.RENT_PROPERTIES}/${id}`);
        const json = await res.json();
        if (!active) return;
        if (res.ok && json.success && json.data) {
          const d = json.data;
          setForm({
            title: d.title || "",
            location: d.location || "",
            propertyType: d.propertyType || "",
            availableFrom: d.availableFrom || "",
            description: d.description || "",
            bhkConfig: d.bhkConfig || "",
            bathrooms: d.bathrooms || "",
            balconies: d.balconies || "",
            totalFloors: d.totalFloors || "",
            propertyFloor: d.propertyFloor || "",
            carpetArea: d.carpetArea || "",
            builtUpArea: d.builtUpArea || "",
            furnishingStatus: d.furnishingStatus || "",
            monthlyRent: d.monthlyRent ?? "",
            securityDeposit: d.securityDeposit ?? "",
            maintenanceCharges: d.maintenanceCharges ?? "",
            maintenanceType: d.maintenanceType || "",
            preferredLeaseDuration: d.preferredLeaseDuration || "",
            noticePeriod: d.noticePeriod || "",
            preferredTenantType: d.preferredTenantType || "Any Suitable Tenant",
            petPolicy: d.petPolicy || "Not Allowed",
            amenities: Array.isArray(d.amenities) ? d.amenities : [],
            youtubeUrl: d.youtubeUrl || "",
            nearbyPlaces:
              Array.isArray(d.nearbyPlaces) && d.nearbyPlaces.length > 0
                ? d.nearbyPlaces
                : [{ name: "", distance: "" }],
            ownerName: d.ownerName || "",
            mobile: d.mobile || "",
            email: d.email || "",
            ownerRole: d.ownerRole || "Owner",
            status: d.status || "Available",
            tenant: d.tenant || "",
          });
          setExistingImages(Array.isArray(d.images) ? d.images : []);
          setExistingFloorPlans(Array.isArray(d.floorPlans) ? d.floorPlans : []);
        } else {
          setError(json.message || "Failed to load rent property");
        }
      } catch (err) {
        if (active) setError(err.message || "Failed to load rent property");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadRent();
    return () => {
      active = false;
    };
  }, [id, isEdit]);

  const setField = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const toggleAmenity = (amenity) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    setNewImages((prev) => [
      ...prev,
      ...files.map((file) => ({ file, url: URL.createObjectURL(file), name: file.name })),
    ]);
    e.target.value = "";
  };

  const handleFloorPlans = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setNewFloorPlans((prev) => [
      ...prev,
      ...files.map((file) => ({
        file,
        name: file.name,
        isPdf: file.type === "application/pdf",
        url: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
      })),
    ]);
    e.target.value = "";
  };

  const handleNearbyChange = (idx, key, val) => {
    setForm((prev) => ({
      ...prev,
      nearbyPlaces: prev.nearbyPlaces.map((np, i) => (i === idx ? { ...np, [key]: val } : np)),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setError("");
    setSuccess("");

    if (!form.title.trim() || !form.location.trim() || !form.propertyType || !form.monthlyRent) {
      setError("Please fill Property Title, Location, Property Type, and Monthly Rent.");
      return;
    }
    if (!form.ownerName.trim() || !form.mobile.trim() || !form.email.trim()) {
      setError("Please fill Owner Full Name, Mobile Number, and Email Address.");
      return;
    }

    try {
      setSaving(true);
      const fd = new FormData();
      Object.entries({
        title: form.title.trim(),
        location: form.location.trim(),
        propertyType: form.propertyType,
        availableFrom: form.availableFrom,
        description: form.description.trim(),
        bhkConfig: form.bhkConfig,
        bathrooms: form.bathrooms,
        balconies: form.balconies,
        totalFloors: form.totalFloors.trim(),
        propertyFloor: form.propertyFloor.trim(),
        carpetArea: form.carpetArea.trim(),
        builtUpArea: form.builtUpArea.trim(),
        furnishingStatus: form.furnishingStatus,
        monthlyRent: form.monthlyRent,
        securityDeposit: form.securityDeposit,
        maintenanceCharges: form.maintenanceCharges,
        maintenanceType: form.maintenanceType,
        preferredLeaseDuration: form.preferredLeaseDuration,
        noticePeriod: form.noticePeriod,
        preferredTenantType: form.preferredTenantType,
        petPolicy: form.petPolicy,
        youtubeUrl: form.youtubeUrl.trim(),
        ownerName: form.ownerName.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim(),
        ownerRole: form.ownerRole,
        status: form.status,
        tenant: form.tenant.trim(),
      }).forEach(([k, v]) => {
        if (v !== undefined && v !== null) fd.append(k, v);
      });

      fd.append("amenities", JSON.stringify(form.amenities));
      fd.append(
        "nearbyPlaces",
        JSON.stringify(form.nearbyPlaces.filter((n) => n.name.trim() || n.distance.trim()))
      );

      if (isEdit) {
        fd.append("existingImages", JSON.stringify(existingImages));
        fd.append("existingFloorPlans", JSON.stringify(existingFloorPlans));
      }

      newImages.forEach((img) => img.file && fd.append("images", img.file));
      newFloorPlans.forEach((fp) => fp.file && fd.append("floorPlans", fp.file));

      const url = isEdit
        ? `${API_ENDPOINTS.RENT_PROPERTIES}/${id}`
        : API_ENDPOINTS.RENT_PROPERTIES;
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, { method, body: fd });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to save rent property");
      }

      setSuccess(isEdit ? "Rent property updated successfully!" : "Rent property added successfully!");
      setTimeout(() => navigate("/rent"), 700);
    } catch (err) {
      setError(err.message || "Error saving rent property");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="AddRent-page">
      <div className="AddRent-header">
        <div>
          <h2>{isEdit ? "Edit Rent Property" : "Add Rent Property"}</h2>
          <p>Fill out the rental property specifications, payment details, and owner information.</p>
        </div>
        <button type="button" className="AddRent-backBtn" onClick={() => navigate("/rent")}>
          <FiArrowLeft /> Manage Rent
        </button>
      </div>

      {loading ? (
        <div className="AddRent-card">Loading rent property...</div>
      ) : (
        <form className="AddRent-form" onSubmit={handleSubmit}>
          {error && <div className="AddRent-alert is-error">{error}</div>}
          {success && (
            <div className="AddRent-alert is-success">
              <FiCheckCircle /> {success}
            </div>
          )}

          {/* 1. Basic Information */}
          <section className="AddRent-card">
            <h3><FiHome /> 1. Basic Information</h3>
            <div className="AddRent-grid">
              <label className="AddRent-field">
                <span>Property Title *</span>
                <input
                  value={form.title}
                  onChange={(e) => setField("title", e.target.value)}
                  placeholder="e.g. 2 BHK Flat for Rent in Patia"
                />
              </label>
              <label className="AddRent-field">
                <span>Property Location *</span>
                <input
                  value={form.location}
                  onChange={(e) => setField("location", e.target.value)}
                  placeholder="Area, City, State"
                />
              </label>
              <label className="AddRent-field">
                <span>Property Type *</span>
                <select
                  value={form.propertyType}
                  onChange={(e) => setField("propertyType", e.target.value)}
                >
                  <option value="">Select type</option>
                  {RENT_PROPERTY_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Available From</span>
                <input
                  type="date"
                  value={form.availableFrom}
                  onChange={(e) => setField("availableFrom", e.target.value)}
                />
              </label>
            </div>
            <label className="AddRent-field">
              <span>Description</span>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                placeholder="Describe key highlights, ventilation, special features..."
              />
            </label>
          </section>

          {/* 2. Property Specifications */}
          <section className="AddRent-card">
            <h3>2. Property Specifications</h3>
            <div className="AddRent-grid">
              <label className="AddRent-field">
                <span>BHK Configuration</span>
                <select value={form.bhkConfig} onChange={(e) => setField("bhkConfig", e.target.value)}>
                  <option value="">Select BHK</option>
                  {BHK_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Bathrooms</span>
                <select value={form.bathrooms} onChange={(e) => setField("bathrooms", e.target.value)}>
                  <option value="">Select</option>
                  {COUNT_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Balconies</span>
                <select value={form.balconies} onChange={(e) => setField("balconies", e.target.value)}>
                  <option value="">Select</option>
                  {BALCONY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Total Floors</span>
                <input value={form.totalFloors} onChange={(e) => setField("totalFloors", e.target.value)} placeholder="e.g. 5" />
              </label>
              <label className="AddRent-field">
                <span>Property Floor</span>
                <input value={form.propertyFloor} onChange={(e) => setField("propertyFloor", e.target.value)} placeholder="e.g. 2nd Floor" />
              </label>
              <label className="AddRent-field">
                <span>Carpet Area (Sq. Ft.)</span>
                <input value={form.carpetArea} onChange={(e) => setField("carpetArea", e.target.value)} placeholder="e.g. 1200" />
              </label>
              <label className="AddRent-field">
                <span>Built-up Area (Sq. Ft.)</span>
                <input value={form.builtUpArea} onChange={(e) => setField("builtUpArea", e.target.value)} placeholder="e.g. 1400" />
              </label>
              <label className="AddRent-field">
                <span>Furnishing Status</span>
                <select value={form.furnishingStatus} onChange={(e) => setField("furnishingStatus", e.target.value)}>
                  <option value="">Select</option>
                  {FURNISHING_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </label>
            </div>
          </section>

          {/* 3. Rental & Payment Details */}
          <section className="AddRent-card">
            <h3>3. Rental &amp; Payment Details</h3>
            <div className="AddRent-grid">
              <label className="AddRent-field">
                <span>Monthly Rent (₹) *</span>
                <input
                  type="number"
                  value={form.monthlyRent}
                  onChange={(e) => setField("monthlyRent", e.target.value)}
                  placeholder="e.g. 12000"
                />
              </label>
              <label className="AddRent-field">
                <span>Security Deposit (₹)</span>
                <input
                  type="number"
                  value={form.securityDeposit}
                  onChange={(e) => setField("securityDeposit", e.target.value)}
                  placeholder="e.g. 24000"
                />
              </label>
              <label className="AddRent-field">
                <span>Maintenance Charges (₹)</span>
                <input
                  type="number"
                  value={form.maintenanceCharges}
                  onChange={(e) => setField("maintenanceCharges", e.target.value)}
                  placeholder="e.g. 1000"
                />
              </label>
              <label className="AddRent-field">
                <span>Maintenance Type</span>
                <select value={form.maintenanceType} onChange={(e) => setField("maintenanceType", e.target.value)}>
                  <option value="">Select</option>
                  {MAINTENANCE_TYPES.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Preferred Lease Duration</span>
                <select value={form.preferredLeaseDuration} onChange={(e) => setField("preferredLeaseDuration", e.target.value)}>
                  <option value="">Select</option>
                  {LEASE_DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Notice Period</span>
                <select value={form.noticePeriod} onChange={(e) => setField("noticePeriod", e.target.value)}>
                  <option value="">Select notice period</option>
                  {NOTICE_PERIODS.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
            </div>
          </section>

          {/* 4. Tenant Preferences */}
          <section className="AddRent-card">
            <h3><FiUsers /> 4. Tenant Preferences</h3>
            <div className="AddRent-grid">
              <label className="AddRent-field">
                <span>Preferred Tenant Type</span>
                <select value={form.preferredTenantType} onChange={(e) => setField("preferredTenantType", e.target.value)}>
                  {TENANT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Pet Policy</span>
                <select value={form.petPolicy} onChange={(e) => setField("petPolicy", e.target.value)}>
                  {PET_POLICIES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Rental Status</span>
                <select value={form.status} onChange={(e) => setField("status", e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="AddRent-field">
                <span>Tenant Name (Optional)</span>
                <input value={form.tenant} onChange={(e) => setField("tenant", e.target.value)} placeholder="If already rented" />
              </label>
            </div>
          </section>

          {/* 5. Facilities & Amenities */}
          <section className="AddRent-card">
            <h3>5. Facilities &amp; Amenities ({form.amenities.length} selected)</h3>
            <div className="AddRent-amenities">
              {RENT_AMENITIES.map(({ k, i }) => {
                const active = form.amenities.includes(k);
                return (
                  <label
                    key={k}
                    className={`AddRent-amenityCard ${active ? "is-active" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleAmenity(k)}
                    />
                    <span className="AddRent-amenityBox">{active && <FiCheck size={12} />}</span>
                    <span className="AddRent-amenityIcon">{i}</span>
                    <span className="AddRent-amenityLabel">{k}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* 6. Property Photos & Documents */}
          <section className="AddRent-card">
            <h3><FiUploadCloud /> 6. Property Photos &amp; Documents</h3>
            <div className="AddRent-grid">
              <div>
                <input ref={imgRef} type="file" accept="image/*" multiple hidden onChange={handleImages} />
                <button type="button" className="AddRent-uploadBox" onClick={() => imgRef.current?.click()}>
                  <FiUploadCloud size={22} />
                  <span>Upload Property Images (Multiple)</span>
                </button>
                <div className="AddRent-previews">
                  {existingImages.map((img, i) => (
                    <div key={`ex-${i}`} className="AddRent-previewItem">
                      <img src={getMediaUrl(img)} alt="Property" />
                      <button type="button" onClick={() => setExistingImages((p) => p.filter((_, idx) => idx !== i))}><FiTrash2 size={12} /></button>
                    </div>
                  ))}
                  {newImages.map((img, i) => (
                    <div key={`nw-${i}`} className="AddRent-previewItem">
                      <img src={img.url} alt={img.name} />
                      <button type="button" onClick={() => setNewImages((p) => p.filter((_, idx) => idx !== i))}><FiTrash2 size={12} /></button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <input ref={fpRef} type="file" accept="image/*,application/pdf" multiple hidden onChange={handleFloorPlans} />
                <button type="button" className="AddRent-uploadBox" onClick={() => fpRef.current?.click()}>
                  <FiFileText size={22} />
                  <span>Upload Floor Plans (PDF / Image)</span>
                </button>
                <div className="AddRent-previews">
                  {existingFloorPlans.map((fp, i) => (
                    <div key={`efp-${i}`} className="AddRent-previewItem">
                      {fp.toLowerCase().endsWith(".pdf") ? <span className="AddRent-pdfTag">PDF</span> : <img src={getMediaUrl(fp)} alt="Floor plan" />}
                      <button type="button" onClick={() => setExistingFloorPlans((p) => p.filter((_, idx) => idx !== i))}><FiTrash2 size={12} /></button>
                    </div>
                  ))}
                  {newFloorPlans.map((fp, i) => (
                    <div key={`nfp-${i}`} className="AddRent-previewItem">
                      {fp.isPdf ? <span className="AddRent-pdfTag">{fp.name}</span> : <img src={fp.url} alt={fp.name} />}
                      <button type="button" onClick={() => setNewFloorPlans((p) => p.filter((_, idx) => idx !== i))}><FiTrash2 size={12} /></button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <label className="AddRent-field" style={{ marginTop: 14 }}>
              <span>Property Video / YouTube Link (Optional)</span>
              <input
                type="url"
                value={form.youtubeUrl}
                onChange={(e) => setField("youtubeUrl", e.target.value)}
                placeholder="https://youtube.com/watch?v=..."
              />
            </label>
          </section>

          {/* 7. Nearby Places */}
          <section className="AddRent-card">
            <h3><FiMapPin /> 7. Nearby Places</h3>
            <div className="AddRent-nearbyList">
              {form.nearbyPlaces.map((np, i) => (
                <div className="AddRent-nearbyRow" key={i}>
                  <input
                    value={np.name}
                    onChange={(e) => handleNearbyChange(i, "name", e.target.value)}
                    placeholder="Landmark (e.g. School)"
                  />
                  <input
                    value={np.distance}
                    onChange={(e) => handleNearbyChange(i, "distance", e.target.value)}
                    placeholder="Distance (e.g. 1 km)"
                  />
                  <button
                    type="button"
                    className="AddRent-delBtn"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        nearbyPlaces:
                          prev.nearbyPlaces.length > 1
                            ? prev.nearbyPlaces.filter((_, idx) => idx !== i)
                            : [{ name: "", distance: "" }],
                      }))
                    }
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="AddRent-addBtn"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  nearbyPlaces: [...prev.nearbyPlaces, { name: "", distance: "" }],
                }))
              }
            >
              <FiPlus /> Add Nearby Place
            </button>
          </section>

          {/* 8. Owner Information */}
          <section className="AddRent-card">
            <h3><FiUser /> 8. Owner Information</h3>
            <div className="AddRent-grid">
              <label className="AddRent-field">
                <span>Full Name *</span>
                <input value={form.ownerName} onChange={(e) => setField("ownerName", e.target.value)} placeholder="Enter full name" />
              </label>
              <label className="AddRent-field">
                <span>Mobile Number *</span>
                <input value={form.mobile} onChange={(e) => setField("mobile", e.target.value)} placeholder="Enter mobile number" />
              </label>
              <label className="AddRent-field">
                <span>Email Address *</span>
                <input type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} placeholder="Enter email address" />
              </label>
              <label className="AddRent-field">
                <span>Owner Role</span>
                <select value={form.ownerRole} onChange={(e) => setField("ownerRole", e.target.value)}>
                  <option value="Owner">Owner</option>
                  <option value="Agent / Broker">Agent / Broker</option>
                </select>
              </label>
            </div>
          </section>

          <div className="AddRent-actions">
            <button type="button" className="AddRent-cancelBtn" onClick={() => navigate("/rent")}>
              Cancel
            </button>
            <button type="submit" className="AddRent-submitBtn" disabled={saving}>
              {saving ? "Saving..." : isEdit ? "Update Rent Property" : "Save Rent Property"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddRent;
