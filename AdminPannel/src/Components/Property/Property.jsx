import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useSearchParams, useParams } from "react-router-dom";
import {
  FaHome, FaKey, FaMapMarkerAlt, FaRulerCombined, FaBed, FaBath, FaRupeeSign, FaShieldAlt,
  FaCloudUploadAlt, FaUser, FaPhoneAlt, FaEnvelope, FaLock, FaCar, FaDumbbell, FaSwimmingPool,
  FaTree, FaChild, FaArrowsAltV, FaCouch, FaCompass, FaFileContract, FaChevronDown,
  FaCalendarAlt, FaTimes, FaCheck, FaFileAlt, FaBuilding, FaTag, FaThLarge, FaTint,
  FaCheckCircle, FaLayerGroup, FaLaptop, FaPlaceOfWorship, FaGamepad, FaWater, FaVideo,
  FaParking, FaPhoneSquareAlt, FaPaw, FaCamera, FaChargingStation, FaUniversity, FaPowerOff,
  FaMountain, FaArchway, FaSort, FaWheelchair, FaSpa, FaCloud, FaCloudRain, FaRecycle,
  FaSeedling, FaFireExtinguisher, FaMap, FaTrash, FaPlus, FaFilePdf, FaDoorOpen,
  FaMapMarkedAlt, FaBriefcase, FaArrowLeft, FaSave, FaPaperPlane, FaYoutube,
} from "react-icons/fa";
import { API_ENDPOINTS, getMediaUrl } from "../../config/api";
import "./PropertyForm.css";

const TYPES = ["Apartment", "Independent House", "Villa / Duplex", "Plot / Land", "Shop", "Office"];
const CATEGORIES = ["Residential", "Commercial", "Industrial", "Agricultural"];
const CATEGORIES_3 = ["Residential", "Commercial", "Industrial"];
const COUNTS = ["1", "2", "3", "4", "5", "6"];
const BHK = ["1BHK", "2BHK", "2.5BHK", "3BHK", "3.5BHK", "4BHK", "4.5BHK"];
const BALCONY = ["0", "1", "2", "3", "4"];
const FACING = ["North", "South", "East", "West", "North-East", "North-West", "South-East", "South-West"];
const FURNISH = ["Unfurnished", "Semi-furnished", "Fully furnished"];
const LAND_USE = ["Gharabadi", "Homestead", "Agricultural", "Commercial", "Industrial", "Orchard / Plantation", "Other"];
const OFFICE_TYPES = ["Room Type", "Hall Type"];
const ADMIN_STATUSES = ["Active", "Draft", "Ready to Move", "Under Construction", "Upcoming", "Pending", "Inactive", "Sold"];
const AREA_FIELDS = { superArea: "Super Built-up Area", builtArea: "Built-up Area", carpetArea: "Carpet Area" };

const HOUSE = { cat: "Residential", plot: true, areas: ["builtArea"], rooms: true, facing: true };
const CFG = {
  Apartment: { cat: "Residential", areas: ["superArea", "builtArea", "carpetArea"], balcony: true, rooms: true, facing: true },
  "Independent House": HOUSE,
  "Villa / Duplex": HOUSE,
  "Plot / Land": { catOptions: CATEGORIES, land: true, facing: true, noFurnish: true, noAmenities: true },
  Shop: { catOptions: CATEGORIES_3, areas: ["superArea", "builtArea", "carpetArea"], facing: true },
  Office: { catOptions: CATEGORIES_3, areas: ["superArea", "builtArea", "carpetArea"], office: true },
};

const AMENITIES = [
  { k: "Swimming Pool", i: <FaSwimmingPool /> },
  { k: "Children Play Area", i: <FaChild /> },
  { k: "Coworking Space", i: <FaLaptop /> },
  { k: "Elevated Podium Garden", i: <FaTree /> },
  { k: "Lift", i: <FaArrowsAltV /> },
  { k: "Temple", i: <FaPlaceOfWorship /> },
  { k: "Indoor Games", i: <FaGamepad /> },
  { k: "Kids' Pool", i: <FaWater /> },
  { k: "Video Door Phones", i: <FaVideo /> },
  { k: "Reserved Parking", i: <FaParking /> },
  { k: "Intercom", i: <FaPhoneSquareAlt /> },
  { k: "Pet Friendly", i: <FaPaw /> },
  { k: "Security", i: <FaShieldAlt /> },
  { k: "CCTV Camera", i: <FaCamera /> },
  { k: "Guest Parking", i: <FaCar /> },
  { k: "EV Charging", i: <FaChargingStation /> },
  { k: "Multipurpose Hall", i: <FaUniversity /> },
  { k: "Club House", i: <FaCheckCircle /> },
  { k: "Power Backup", i: <FaPowerOff /> },
  { k: "Landscape", i: <FaMountain /> },
  { k: "Grand Entrance", i: <FaArchway /> },
  { k: "High Speed Lift", i: <FaSort /> },
  { k: "Earthquake-Resistant Structure", i: <FaBuilding /> },
  { k: "Senior Citizen Seating", i: <FaWheelchair /> },
  { k: "Yoga", i: <FaSpa /> },
  { k: "Society Office", i: <FaHome /> },
  { k: "Sky Lounge", i: <FaCloud /> },
  { k: "Rainwater Harvesting", i: <FaCloudRain /> },
  { k: "Sewage Treatment Plant", i: <FaRecycle /> },
  { k: "Gym", i: <FaDumbbell /> },
  { k: "Garden", i: <FaSeedling /> },
  { k: "Water Supply", i: <FaTint /> },
  { k: "Fire Safety", i: <FaFireExtinguisher /> },
  { k: "Parking", i: <FaParking /> },
  { k: "Gated Community", i: <FaShieldAlt /> },
];

const INITIAL_AMENITIES_COUNT = 12;
const MAX_IMAGES = 10;

const initial = {
  title: "",
  location: "",
  description: "",
  type: "",
  category: "",
  superArea: "",
  builtArea: "",
  carpetArea: "",
  balcony: "",
  plotL: "",
  plotB: "",
  plotArea: "",
  landUse: "",
  officeType: "",
  bedrooms: "",
  bathrooms: "",
  bedDims: [],
  bathDims: [],
  balconyDims: [],
  totalUnits: "",
  unitConfigs: [],
  facing: "",
  furnishing: "",
  price: "",
  priceBasis: "",
  rent: "",
  rera: "",
  availability: "",
  amenities: [],
  images: [], // { id, url, file?, existingPath? }
  floorPlans: [], // { id, url, file?, isPdf, name, existingPath? }
  brochurePdf: null, // { file?, name, existingPath? }
  youtubeUrl: "",
  nearbyPlaces: [{ name: "", distance: "" }],
  name: "",
  mobile: "",
  email: "",
  status: "Active",
  isFeatured: false,
  isBestProperty: false,
  isNewProject: false,
};

const clean = (v) => String(v || "").replace(/[^0-9.]/g, "");
const calc = (l, b) => {
  const r = parseFloat(l) * parseFloat(b);
  return Number.isFinite(r) && r > 0 ? String(parseFloat(r.toFixed(2))) : "";
};
const resize = (arr, n) => Array.from({ length: n }, (_, i) => arr[i] || { l: "", b: "" });
const inr = (n) => Number(n).toLocaleString("en-IN");

const getBases = (f) => {
  const c = CFG[f.type];
  if (!c) return [];
  const list = [];
  (c.areas || []).forEach((k) => {
    if (parseFloat(f[k]) > 0) list.push({ k, label: AREA_FIELDS[k], val: parseFloat(f[k]) });
  });
  if ((c.plot || c.land) && parseFloat(f.plotArea) > 0) {
    list.push({ k: "plotArea", label: c.land ? "Land Area" : "Plot Size", val: parseFloat(f.plotArea) });
  }
  return list.map((b) => ({ ...b, text: `${b.label} · ${inr(b.val)} sq ft` }));
};

const pickBasis = (f, bases) =>
  bases.find((b) => b.k === f.priceBasis) || (bases.length === 1 ? bases[0] : null);

const Field = ({ id, label, required, error, className = "", children }) => (
  <div className={`PropertyForm-field ${className}`}>
    <label className="PropertyForm-label" htmlFor={id}>
      {label}
      {required && <span className="PropertyForm-req">*</span>}
    </label>
    {children}
    {error && <span className="PropertyForm-error" role="alert">{error}</span>}
  </div>
);

const InputBox = ({ icon, suffix, error, ...props }) => (
  <div className={`PropertyForm-inputBox ${error ? "is-error" : ""}`}>
    {icon && <span className="PropertyForm-inputIcon">{icon}</span>}
    <input {...props} />
    {suffix && <span className="PropertyForm-suffix">{suffix}</span>}
  </div>
);

const SelectBox = ({ id, icon, value, onChange, options, placeholder, error }) => {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const ref = useRef(null);

  useEffect(() => {
    const down = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const key = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, []);

  const toggle = () => {
    setOpen((o) => !o);
    setHi(Math.max(0, options.indexOf(value)));
  };

  const pick = (opt) => {
    onChange(opt);
    setOpen(false);
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      open ? setHi((i) => Math.min(options.length - 1, i + 1)) : toggle();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHi((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open && hi >= 0 ? pick(options[hi]) : toggle();
    }
  };

  return (
    <div className="PropertyForm-dropdown" ref={ref}>
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`PropertyForm-dropdownBtn ${error ? "is-error" : ""} ${open ? "is-open" : ""}`}
        onClick={toggle}
        onKeyDown={onKey}
      >
        {icon && <span className="PropertyForm-inputIcon">{icon}</span>}
        <span className={value ? "PropertyForm-dropdownVal" : "PropertyForm-dropdownPlaceholder"}>
          {value || placeholder}
        </span>
        <FaChevronDown className={`PropertyForm-dropdownChevron ${open ? "is-open" : ""}`} />
      </button>

      {open && (
        <ul className="PropertyForm-dropdownList" role="listbox">
          {options.map((opt, idx) => {
            const isSelected = opt === value;
            const isActive = idx === hi;
            return (
              <li
                key={opt}
                role="option"
                aria-selected={isSelected}
                className={`PropertyForm-dropdownOpt ${isActive ? "is-active" : ""} ${isSelected ? "is-selected" : ""}`}
                onMouseEnter={() => setHi(idx)}
                onClick={() => pick(opt)}
              >
                <span>{opt}</span>
                {isSelected && <FaCheck />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const MultiSelectUnits = ({ id, icon, options, value = [], onChange, placeholder }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const down = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const key = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, []);

  const toggleItem = (opt) => {
    const exists = value.some((item) => item.type === opt);
    if (exists) {
      onChange(value.filter((item) => item.type !== opt));
    } else {
      onChange([...value, { type: opt, quantity: "" }]);
    }
  };

  const updateQty = (opt, qty) => {
    const cleanQty = String(qty || "").replace(/\D/g, "");
    onChange(value.map((item) => (item.type === opt ? { ...item, quantity: cleanQty } : item)));
  };

  const removeItem = (opt) => {
    onChange(value.filter((item) => item.type !== opt));
  };

  const summary =
    value.length > 0
      ? value.map((u) => (u.quantity ? `${u.type} (${u.quantity})` : u.type)).join(", ")
      : "";

  return (
    <div className="PropertyForm-dropdown" ref={ref}>
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`PropertyForm-dropdownBtn ${open ? "is-open" : ""}`}
        onClick={() => setOpen((o) => !o)}
      >
        {icon && <span className="PropertyForm-inputIcon">{icon}</span>}
        <span className={summary ? "PropertyForm-dropdownVal" : "PropertyForm-dropdownPlaceholder"}>
          {summary || placeholder}
        </span>
        <FaChevronDown className={`PropertyForm-dropdownChevron ${open ? "is-open" : ""}`} />
      </button>

      {open && (
        <ul className="PropertyForm-dropdownList" role="listbox" aria-multiselectable="true">
          {options.map((opt) => {
            const isSelected = value.some((item) => item.type === opt);
            return (
              <li
                key={opt}
                role="option"
                aria-selected={isSelected}
                className={`PropertyForm-dropdownOpt ${isSelected ? "is-selected" : ""}`}
                onClick={() => toggleItem(opt)}
              >
                <span className="PropertyForm-multiLeft">
                  <span className={`PropertyForm-multiCheck ${isSelected ? "is-on" : ""}`}>
                    {isSelected && <FaCheck />}
                  </span>
                  <span>{opt}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {value.length > 0 && (
        <div className="PropertyForm-unitList">
          {value.map((u) => (
            <div className="PropertyForm-unitItem" key={u.type}>
              <span className="PropertyForm-unitLabel">{u.type}</span>
              <div className="PropertyForm-unitQtyWrap">
                <input
                  type="text"
                  inputMode="numeric"
                  className="PropertyForm-unitQty"
                  placeholder="Qty"
                  aria-label={`${u.type} quantity`}
                  value={u.quantity}
                  onChange={(e) => updateQty(u.type, e.target.value)}
                />
                <span className="PropertyForm-unitSuffix">Units</span>
              </div>
              <button
                type="button"
                className="PropertyForm-unitDel"
                aria-label={`Remove ${u.type}`}
                onClick={() => removeItem(u.type)}
              >
                <FaTimes />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Section = ({ icon, title, subtitle, children }) => (
  <section className="PropertyForm-section">
    <div className="PropertyForm-sectionHead">
      <span className="PropertyForm-sectionIcon">{icon}</span>
      <div>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
    {children}
  </section>
);

const DimRow = ({ label, l, b, onL, onB, area }) => (
  <div className={`PropertyForm-dimRow ${!label ? "PropertyForm-dimRow--noLabel" : ""}`}>
    {label && <span className="PropertyForm-dimLabel">{label}</span>}
    <InputBox suffix="ft" inputMode="decimal" placeholder="Length" value={l} onChange={(e) => onL(clean(e.target.value))} />
    <span className="PropertyForm-dimOp">×</span>
    <InputBox suffix="ft" inputMode="decimal" placeholder="Breadth" value={b} onChange={(e) => onB(clean(e.target.value))} />
    <span className="PropertyForm-dimOp">=</span>
    <div className={`PropertyForm-dimResult ${area ? "is-on" : ""}`}>
      {area ? `${inr(area)} sq ft` : "— sq ft"}
    </div>
  </div>
);

const RoomDims = ({ title, dims, onChange }) =>
  dims.length > 0 ? (
    <div className="PropertyForm-rooms">
      <div className="PropertyForm-roomsHead">
        <strong>{title} Dimensions</strong>
        <small>Enter length × breadth of each room (in feet)</small>
      </div>
      {dims.map((d, i) => (
        <DimRow
          key={i}
          label={`${title} ${i + 1}`}
          l={d.l || ""}
          b={d.b || ""}
          area={calc(d.l, d.b)}
          onL={(v) => onChange(i, "l", v)}
          onB={(v) => onChange(i, "b", v)}
        />
      ))}
    </div>
  ) : null;

const Property = () => {
  const navigate = useNavigate();
  const { id: routeId } = useParams();
  const [searchParams] = useSearchParams();
  const sellId = searchParams.get("sellId");
  const propertyEditId = routeId || searchParams.get("id");

  const isSellEdit = Boolean(sellId);
  const isPropertyEdit = Boolean(propertyEditId) && !isSellEdit;
  const isEditing = isSellEdit || isPropertyEdit;

  const [mode, setMode] = useState("sell");
  const [f, setF] = useState({ ...initial });
  const [locationsList, setLocationsList] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedPincode, setSelectedPincode] = useState("");
  const [loadingLocations, setLoadingLocations] = useState(true);
  const [errors, setErrors] = useState({});
  const [loadingInitial, setLoadingInitial] = useState(isEditing);
  const [busy, setBusy] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [drag, setDrag] = useState(false);
  const [fpDrag, setFpDrag] = useState(false);
  const [toast, setToast] = useState(null);

  const fileRef = useRef(null);
  const fpRef = useRef(null);
  const brochureRef = useRef(null);

  const notify = (msg, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 3200);
  };

  // Load existing SellRentListing or Property when editing
  useEffect(() => {
    let active = true;
    const fetchLocations = async () => {
      try {
        setLoadingLocations(true);
        const res = await fetch(`${API_ENDPOINTS.LOCATIONS}?status=Active`);
        const json = await res.json();
        if (active && json.success && Array.isArray(json.data)) {
          setLocationsList(json.data);
        }
      } catch (err) {
        console.error("Failed to fetch active locations:", err);
      } finally {
        if (active) setLoadingLocations(false);
      }
    };
    fetchLocations();
    return () => {
      active = false;
    };
  }, []);

  // Sync saved location into State, City, Area & Pincode when editing
  useEffect(() => {
    if (!isEditing || !f.location) return;
    if (selectedState || selectedCity || selectedArea) return;

    const raw = String(f.location).trim();
    if (!raw) return;

    const pinMatch = raw.match(/\s*-\s*(\d{6})\s*$/);
    const extractedPin = pinMatch ? pinMatch[1] : "";
    const withoutPin = pinMatch ? raw.slice(0, pinMatch.index).trim() : raw;
    const parts = withoutPin.split(",").map((s) => s.trim()).filter(Boolean);

    // 1. Try matching against loaded locationsList
    const exactMatch = locationsList.find((l) => {
      const fullA = [l.area, l.city, l.state].filter(Boolean).join(", ").toLowerCase();
      return (
        fullA === withoutPin.toLowerCase() ||
        (parts.length >= 3 &&
          l.area?.toLowerCase() === parts[0].toLowerCase() &&
          l.city?.toLowerCase() === parts[1].toLowerCase() &&
          l.state?.toLowerCase() === parts[2].toLowerCase()) ||
        (parts.length === 2 &&
          l.area?.toLowerCase() === parts[0].toLowerCase() &&
          l.city?.toLowerCase() === parts[1].toLowerCase())
      );
    });

    if (exactMatch) {
      setSelectedState(exactMatch.state || "");
      setSelectedCity(exactMatch.city || "");
      setSelectedArea(exactMatch.area || "");
      setSelectedPincode(exactMatch.pincode || extractedPin || "");
      return;
    }

    // 2. Fallback parse from string parts
    if (parts.length >= 3) {
      setSelectedArea(parts[0]);
      setSelectedCity(parts[1]);
      setSelectedState(parts[2]);
      setSelectedPincode(extractedPin);
    } else if (parts.length === 2) {
      setSelectedCity(parts[0]);
      setSelectedState(parts[1]);
      setSelectedPincode(extractedPin);
    }
  }, [isEditing, f.location, locationsList, selectedState, selectedCity, selectedArea]);

  useEffect(() => {
    if (!isEditing) return;

    let cancelled = false;
    const load = async () => {
      try {
        setLoadingInitial(true);
        const url = isSellEdit
          ? `${API_ENDPOINTS.SELL_RENT}/${sellId}`
          : `${API_ENDPOINTS.PROPERTIES}/${propertyEditId}`;
        const res = await fetch(url);
        const json = await res.json();
        if (cancelled) return;

        if (!res.ok || !json?.success || !json?.data) {
          notify(json?.message || "Failed to load property details", true);
          return;
        }

        const d = json.data;
        if (d.listingType === "rent") setMode("rent");
        else setMode("sell");

        setF({
          ...initial,
          title: d.title || "",
          location: d.location || "",
          description: d.description || "",
          type: d.propertyType || "",
          category: d.category || "",
          superArea: d.superArea || "",
          builtArea: d.builtArea || d.area || "",
          carpetArea: d.carpetArea || "",
          balcony: d.balcony || "",
          plotL: d.plotLength || "",
          plotB: d.plotBreadth || "",
          plotArea: d.plotArea || d.projectArea || "",
          landUse: d.landUse || "",
          officeType: d.officeType || "",
          bedrooms: d.bedrooms || "",
          bathrooms: d.bathrooms || "",
          bedDims: Array.isArray(d.bedroomDims) ? d.bedroomDims : [],
          bathDims: Array.isArray(d.bathroomDims) ? d.bathroomDims : [],
          balconyDims: Array.isArray(d.balconyDims) ? d.balconyDims : [],
          totalUnits: d.totalUnits || "",
          unitConfigs:
            Array.isArray(d.unitConfigs) && d.unitConfigs.length > 0
              ? d.unitConfigs.map((u) => ({ type: u.type || "", quantity: u.quantity || "" }))
              : d.totalUnits
              ? [{ type: String(d.totalUnits), quantity: "" }]
              : [],
          facing: d.facing || "",
          furnishing: d.furnishing || "",
          price: d.price ? String(d.price) : "",
          priceBasis: d.priceBasis || "",
          rent: d.rent ? String(d.rent) : d.rental ? String(d.rental) : "",
          rera: d.rera || "",
          availability: d.availability || "",
          amenities: Array.isArray(d.amenities) ? d.amenities : [],
          images: (Array.isArray(d.images) ? d.images : []).map((p, idx) => ({
            id: `existing-img-${idx}-${p}`,
            url: getMediaUrl(p),
            existingPath: p,
          })),
          floorPlans: (Array.isArray(d.floorPlans) ? d.floorPlans : []).map((p, idx) => ({
            id: `existing-fp-${idx}-${p}`,
            url: getMediaUrl(p),
            isPdf: String(p).toLowerCase().endsWith(".pdf"),
            name: String(p).split("/").pop() || `Plan ${idx + 1}`,
            existingPath: p,
          })),
          brochurePdf: d.brochurePdf
            ? {
                name: String(d.brochurePdf).split("/").pop() || "Brochure.pdf",
                existingPath: d.brochurePdf,
              }
            : null,
          youtubeUrl: d.youtubeUrl || "",
          nearbyPlaces:
            Array.isArray(d.nearbyPlaces) && d.nearbyPlaces.length > 0
              ? d.nearbyPlaces.map((np) => ({ name: np.name || "", distance: np.distance || "" }))
              : [{ name: "", distance: "" }],
          name: d.ownerName || "",
          mobile: d.phone || "",
          email: d.email || "",
          status: d.status || "Active",
          isFeatured: Boolean(d.isFeatured),
          isBestProperty: Boolean(d.isBestProperty),
          isNewProject: Boolean(d.isNewProject),
        });
      } catch (err) {
        console.error("Failed to load edit property:", err);
        notify("Network error while loading property", true);
      } finally {
        if (!cancelled) setLoadingInitial(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [isEditing, isSellEdit, sellId, propertyEditId]);

  const c = CFG[f.type];
  const isSell = mode === "sell";

  const patch = (o) => {
    setF((prev) => ({ ...prev, ...o }));
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(o).forEach((k) => delete next[k]);
      return next;
    });
  };
  const set = (k, v) => patch({ [k]: v });
  const num = (k) => (e) => set(k, clean(e.target.value));
  const txt = (k) => (e) => set(k, e.target.value);
  const err = (k) => errors[k];

  const changeType = (v) => {
    const cfg = CFG[v];
    patch({
      type: v,
      category: cfg?.cat || "",
      superArea: "",
      builtArea: "",
      carpetArea: "",
      balcony: "",
      plotL: "",
      plotB: "",
      plotArea: "",
      landUse: "",
      officeType: "",
      bedrooms: "",
      bathrooms: "",
      bedDims: [],
      bathDims: [],
      balconyDims: [],
      priceBasis: "",
    });
  };

  const changeCount = (kind, dimsKey) => (v) =>
    patch({ [kind]: v, [dimsKey]: resize(f[dimsKey], parseInt(v || "0", 10)) });

  const setRoom = (dimsKey) => (i, key, val) =>
    set(dimsKey, f[dimsKey].map((d, idx) => (idx === i ? { ...d, [key]: val } : d)));

  const setPlotDim = (k, v) => {
    const n = { plotL: f.plotL, plotB: f.plotB, [k]: v };
    const both = n.plotL && n.plotB;
    const area = both ? calc(n.plotL, n.plotB) : c?.land ? f.plotArea : "";
    patch({ [k]: v, plotArea: area });
  };

  const toggleAmenity = (k) =>
    set("amenities", f.amenities.includes(k) ? f.amenities.filter((a) => a !== k) : [...f.amenities, k]);

  const addFiles = (list) => {
    const next = [...f.images];
    Array.from(list).forEach((file) => {
      if (next.length < MAX_IMAGES && /^image\/(jpe?g|png|webp)$/.test(file.type)) {
        next.push({ id: `${file.name}-${Date.now()}-${Math.random()}`, file, url: URL.createObjectURL(file) });
      }
    });
    set("images", next);
  };

  const removeImage = (id) => {
    const target = f.images.find((x) => x.id === id);
    if (target?.file && target.url) URL.revokeObjectURL(target.url);
    set("images", f.images.filter((x) => x.id !== id));
  };

  const addFloorPlans = (list) => {
    const next = [...f.floorPlans];
    Array.from(list).forEach((file) => {
      const ok = /^image\/(jpe?g|png|webp)$/.test(file.type) || file.type === "application/pdf";
      if (next.length < MAX_IMAGES && ok) {
        next.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          file,
          isPdf: file.type === "application/pdf",
          name: file.name,
          url: URL.createObjectURL(file),
        });
      }
    });
    set("floorPlans", next);
  };

  const removeFloorPlan = (id) => {
    const target = f.floorPlans.find((x) => x.id === id);
    if (target?.file && target.url) URL.revokeObjectURL(target.url);
    set("floorPlans", f.floorPlans.filter((x) => x.id !== id));
  };

  const updateNearbyPlace = (idx, key, val) => {
    set("nearbyPlaces", f.nearbyPlaces.map((item, i) => (i === idx ? { ...item, [key]: val } : item)));
  };
  const addNearbyPlace = () => set("nearbyPlaces", [...f.nearbyPlaces, { name: "", distance: "" }]);
  const removeNearbyPlace = (idx) => {
    const next = f.nearbyPlaces.filter((_, i) => i !== idx);
    set("nearbyPlaces", next.length ? next : [{ name: "", distance: "" }]);
  };

  const bases = getBases(f);
  const basis = pickBasis(f, bases);
  const psf = basis && parseFloat(f.price) > 0 ? Math.round(parseFloat(f.price) / basis.val) : "";

  const handleSave = async (asDraft = false) => {
    if (busy) return;
    if (!f.title.trim()) {
      setErrors({ title: "Enter a property title" });
      notify("Please enter a property title", true);
      return;
    }

    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("listingType", mode);
      fd.append("title", f.title.trim());
      fd.append("location", f.location.trim());
      fd.append("description", f.description);
      fd.append("propertyType", f.type || "Apartment");
      fd.append("category", f.category || "Residential");
      fd.append("area", f.builtArea || f.plotArea || "");
      fd.append("projectArea", f.plotArea || f.builtArea || "");
      fd.append("superArea", f.superArea || f.builtArea || f.plotArea || "");
      fd.append("builtArea", f.builtArea);
      fd.append("carpetArea", f.carpetArea);
      fd.append("balcony", f.balcony);
      fd.append("plotLength", f.plotL);
      fd.append("plotBreadth", f.plotB);
      fd.append("plotArea", f.plotArea);
      fd.append("landUse", f.landUse);
      fd.append("officeType", f.officeType);
      const cleanUnits = (f.unitConfigs || []).filter((u) => u && u.type);
      const totalUnitsSummary =
        cleanUnits.length > 0
          ? cleanUnits.map((u) => (u.quantity ? `${u.type} (${u.quantity})` : u.type)).join(", ")
          : f.totalUnits;
      const totalHousesSum = cleanUnits.reduce((sum, u) => sum + (parseInt(u.quantity, 10) || 0), 0);

      fd.append("totalUnits", totalUnitsSummary);
      fd.append("unitConfigs", JSON.stringify(cleanUnits));
      if (totalHousesSum > 0) {
        fd.append("houses", String(totalHousesSum));
      }
      fd.append("bedrooms", f.bedrooms);
      fd.append("bathrooms", f.bathrooms);
      fd.append("bedroomDims", JSON.stringify(f.bedDims));
      fd.append("bathroomDims", JSON.stringify(f.bathDims));
      fd.append("balconyDims", JSON.stringify(f.balconyDims));
      fd.append("facing", f.facing);
      fd.append("furnishing", f.furnishing);
      fd.append("price", f.price || "");
      fd.append("priceBasis", isSell && basis ? basis.label : "");
      fd.append("rent", f.rent || "");
      fd.append("rental", f.rent || "");
      fd.append("psf", isSell && psf ? String(psf) : "");
      fd.append("pricePerSqft", isSell && psf ? String(psf) : "");
      fd.append("rera", f.rera);
      fd.append("availability", f.availability);
      fd.append("amenities", JSON.stringify(f.amenities || []));
      fd.append("nearbyPlaces", JSON.stringify(f.nearbyPlaces || []));
      fd.append("youtubeUrl", (f.youtubeUrl || "").trim());
      fd.append("ownerName", f.name);
      fd.append("phone", f.mobile);
      fd.append("email", f.email);
      fd.append("isFeatured", String(Boolean(f.isFeatured)));
      fd.append("isBestProperty", String(Boolean(f.isBestProperty)));
      fd.append("isNewProject", String(Boolean(f.isNewProject)));
      fd.append("status", asDraft ? "Draft" : f.status || "Active");
      fd.append("isDraft", String(Boolean(asDraft)));

      const existingImages = f.images.filter((x) => x.existingPath).map((x) => x.existingPath);
      const existingFloorPlans = f.floorPlans.filter((x) => x.existingPath).map((x) => x.existingPath);
      fd.append("existingImages", JSON.stringify(existingImages));
      fd.append("existingFloorPlans", JSON.stringify(existingFloorPlans));

      f.images.forEach((x) => {
        if (x.file) fd.append("images", x.file);
      });
      f.floorPlans.forEach((x) => {
        if (x.file) fd.append("floorPlans", x.file);
      });
      if (f.brochurePdf?.file) {
        fd.append("brochurePdf", f.brochurePdf.file);
      } else {
        fd.append("existingBrochurePdf", f.brochurePdf?.existingPath || "");
      }

      let endpoint = API_ENDPOINTS.PROPERTIES;
      let method = "POST";

      if (isSellEdit) {
        endpoint = `${API_ENDPOINTS.SELL_RENT}/${sellId}`;
        method = "PUT";
      } else if (isPropertyEdit) {
        endpoint = `${API_ENDPOINTS.PROPERTIES}/${propertyEditId}`;
        method = "PUT";
      }

      const res = await fetch(endpoint, { method, body: fd });
      const json = await res.json();

      if (!res.ok || !json?.success) {
        throw new Error(json?.message || "Failed to save property");
      }

      if (isSellEdit) {
        notify("Sell property updated successfully!");
        setTimeout(() => navigate("/sell"), 700);
      } else if (isPropertyEdit) {
        notify("Property updated successfully!");
        setTimeout(() => navigate("/properties"), 700);
      } else {
        notify(asDraft ? "Saved as Draft!" : "Property published successfully!");
        setTimeout(() => navigate("/properties"), 700);
      }
    } catch (error) {
      notify(error.message || "Failed to save property", true);
    } finally {
      setBusy(false);
    }
  };

  const areaField = (k) => (
    <Field key={k} id={`pf-${k}`} label={AREA_FIELDS[k]}>
      <InputBox id={`pf-${k}`} icon={<FaRulerCombined />} suffix="Sq. Ft." inputMode="decimal" value={f[k]} onChange={num(k)} placeholder="e.g. 1200" />
    </Field>
  );

  if (loadingInitial) {
    return (
      <div className="PropertyForm-wrap">
        <div className="PropertyForm-card" style={{ textAlign: "center", padding: "3rem", color: "#64748b" }}>
          Loading property details...
        </div>
      </div>
    );
  }

  return (
    <div className="PropertyForm-wrap">
      {toast && (
        <div className={`PropertyForm-toast ${toast.isError ? "is-error" : ""}`}>
          {toast.msg}
        </div>
      )}

      <div className="PropertyForm-topbar">
        <div>
          <h1>
            {isSellEdit
              ? "Edit Sell Property Request"
              : isPropertyEdit
              ? "Edit Property"
              : "Add New Property"}
          </h1>
          <p>
            {isSellEdit
              ? "Update this owner listing and save changes back to Sell Management."
              : "Fill in the property specifications, media, floor plans, and nearby landmarks."}
          </p>
        </div>

        <div className="PropertyForm-topActions">
          <button
            type="button"
            className="PropertyForm-btn"
            onClick={() => navigate(isSellEdit ? "/sell" : "/properties")}
          >
            <FaArrowLeft /> Back
          </button>

          {!isSellEdit && (
            <button
              type="button"
              className="PropertyForm-btn"
              disabled={busy}
              onClick={() => handleSave(true)}
            >
              <FaSave /> Save as Draft
            </button>
          )}

          <button
            type="button"
            className="PropertyForm-btn PropertyForm-btn--primary"
            disabled={busy}
            onClick={() => handleSave(false)}
          >
            <FaPaperPlane />
            {busy ? "Saving..." : isEditing ? "Update Property" : "Publish Property"}
          </button>
        </div>
      </div>

      {/* Sell / Rent mode tabs removed — /properties/add is for Sale properties */}

      <form
        className="PropertyForm-card"
        onSubmit={(e) => {
          e.preventDefault();
          handleSave(false);
        }}
      >
        <Section icon={<FaFileAlt />} title="Basic Information" subtitle="Property title, location, BHK and RERA">
          <div className="PropertyForm-grid PropertyForm-grid--2">
            <Field id="pf-title" label="Property Title" required error={err("title")}>
              <InputBox id="pf-title" icon={<FaHome />} value={f.title} onChange={txt("title")} error={err("title")} placeholder="e.g. 3 BHK Luxury Home" />
            </Field>
            <Field id="pf-state" label="State">
              <SelectBox
                id="pf-state"
                icon={<FaMapMarkerAlt />}
                options={Array.from(
                  new Set([
                    ...locationsList.map((l) => l.state).filter(Boolean),
                    ...(selectedState ? [selectedState] : []),
                  ])
                ).sort((a, b) => a.localeCompare(b))}
                value={selectedState}
                onChange={(nextState) => {
                  setSelectedState(nextState);
                  setSelectedCity("");
                  setSelectedArea("");
                  setSelectedPincode("");
                  set("location", "");
                }}
                placeholder={loadingLocations ? "Loading states..." : "Select State"}
              />
            </Field>
          </div>

          <div className="PropertyForm-grid PropertyForm-grid--2">
            <Field id="pf-city" label="City">
              <SelectBox
                id="pf-city"
                icon={<FaMapMarkerAlt />}
                options={
                  selectedState
                    ? Array.from(
                        new Set([
                          ...locationsList
                            .filter((l) => l.state === selectedState)
                            .map((l) => l.city)
                            .filter(Boolean),
                          ...(selectedCity ? [selectedCity] : []),
                        ])
                      ).sort((a, b) => a.localeCompare(b))
                    : []
                }
                value={selectedCity}
                onChange={(nextCity) => {
                  setSelectedCity(nextCity);
                  setSelectedArea("");
                  setSelectedPincode("");
                  set("location", "");
                }}
                placeholder={selectedState ? "Select City" : "Select State first"}
              />
            </Field>
            <Field id="pf-area" label="Area / Locality *">
              <SelectBox
                id="pf-area"
                icon={<FaMapMarkerAlt />}
                options={
                  selectedState && selectedCity
                    ? Array.from(
                        new Set([
                          ...locationsList
                            .filter((l) => l.state === selectedState && l.city === selectedCity)
                            .map((l) => l.area)
                            .filter(Boolean),
                          ...(selectedArea ? [selectedArea] : []),
                        ])
                      ).sort((a, b) => a.localeCompare(b))
                    : []
                }
                value={selectedArea}
                onChange={(nextArea) => {
                  setSelectedArea(nextArea);
                  const match = locationsList.find(
                    (l) => l.state === selectedState && l.city === selectedCity && l.area === nextArea
                  );
                  const pin = match?.pincode || "";
                  setSelectedPincode(pin);
                  set(
                    "location",
                    [nextArea, selectedCity, selectedState].filter(Boolean).join(", ") +
                      (pin ? ` - ${pin}` : "")
                  );
                }}
                placeholder={selectedCity ? "Select Area / Locality" : "Select City first"}
              />
            </Field>
          </div>

          <div className="PropertyForm-grid PropertyForm-grid--2">
            <Field id="pf-pincode" label="Pincode">
              <InputBox
                id="pf-pincode"
                icon={<FaMapMarkerAlt />}
                value={selectedPincode}
                readOnly
                placeholder="Auto-filled from Area / Locality"
              />
            </Field>
            <div />
          </div>

          <div className="PropertyForm-grid PropertyForm-grid--2">
            <Field id="pf-units" label="Total Units">
              <MultiSelectUnits
                id="pf-units"
                icon={<FaBuilding />}
                options={BHK}
                value={f.unitConfigs}
                onChange={(next) => set("unitConfigs", next)}
                placeholder="Select BHK & Quantities (Multiple)"
              />
            </Field>
            <Field id="pf-rera" label="RERA Number (Optional)">
              <InputBox id="pf-rera" icon={<FaFileContract />} value={f.rera} onChange={txt("rera")} placeholder="e.g. CD/2024/000123" />
            </Field>
          </div>

          <Field id="pf-desc" label="Description">
            <textarea id="pf-desc" className="PropertyForm-textarea" rows={3} value={f.description} onChange={txt("description")} placeholder="Write detailed description about your property..." />
          </Field>
        </Section>

        <Section icon={<FaBuilding />} title="Property Details" subtitle="Provide property specifications">
          <div className="PropertyForm-grid">
            <Field id="pf-type" label="Property Type">
              <SelectBox id="pf-type" icon={<FaHome />} options={TYPES} value={f.type} onChange={changeType} placeholder="Select Property Type" />
            </Field>

            {c && (
              <Field id="pf-category" label="Category">
                {c.cat ? (
                  <div className="PropertyForm-locked">
                    <FaLayerGroup />
                    <span>{c.cat}</span>
                    <em><FaLock /> Auto-selected</em>
                  </div>
                ) : (
                  <SelectBox id="pf-category" icon={<FaLayerGroup />} options={c.catOptions} value={f.category} onChange={(v) => set("category", v)} placeholder="Select Category" />
                )}
              </Field>
            )}

            {c?.land && (
              <Field id="pf-landuse" label="Land Use">
                <SelectBox id="pf-landuse" icon={<FaMapMarkedAlt />} options={LAND_USE} value={f.landUse} onChange={(v) => set("landUse", v)} placeholder="Select Land Use" />
              </Field>
            )}

            {c?.office && (
              <Field id="pf-office" label="Office Type">
                <SelectBox id="pf-office" icon={<FaBriefcase />} options={OFFICE_TYPES} value={f.officeType} onChange={(v) => set("officeType", v)} placeholder="Select Office Type" />
              </Field>
            )}
          </div>

          {!c && (
            <div className="PropertyForm-hint">
              <FaBuilding /> Select a property type to see the details you need to fill in.
            </div>
          )}

          {c?.plot && (
            <Field id="pf-plot" label="Plot Size (Length × Breadth)">
              <DimRow l={f.plotL} b={f.plotB} area={f.plotArea} onL={(v) => setPlotDim("plotL", v)} onB={(v) => setPlotDim("plotB", v)} />
            </Field>
          )}

          {c?.land && (
            <div className="PropertyForm-grid">
              <Field id="pf-plotL" label="Length">
                <InputBox id="pf-plotL" icon={<FaRulerCombined />} suffix="ft" inputMode="decimal" value={f.plotL} onChange={(e) => setPlotDim("plotL", clean(e.target.value))} placeholder="e.g. 30" />
              </Field>
              <Field id="pf-plotB" label="Breadth">
                <InputBox id="pf-plotB" icon={<FaRulerCombined />} suffix="ft" inputMode="decimal" value={f.plotB} onChange={(e) => setPlotDim("plotB", clean(e.target.value))} placeholder="e.g. 50" />
              </Field>
              <Field id="pf-plotArea" label="Land Area">
                <InputBox id="pf-plotArea" icon={<FaRulerCombined />} suffix="Sq. Ft." inputMode="decimal" value={f.plotArea} onChange={num("plotArea")} placeholder="Auto-calculated" />
              </Field>
            </div>
          )}

          {c?.areas && <div className="PropertyForm-grid">{c.areas.map(areaField)}</div>}

          {c?.rooms && (
            <>
              <div className="PropertyForm-grid">
                <Field id="pf-beds" label="Bedrooms">
                  <SelectBox id="pf-beds" icon={<FaBed />} options={COUNTS} value={f.bedrooms} onChange={changeCount("bedrooms", "bedDims")} placeholder="e.g. 3" />
                </Field>
                <Field id="pf-baths" label="Bathrooms">
                  <SelectBox id="pf-baths" icon={<FaBath />} options={COUNTS} value={f.bathrooms} onChange={changeCount("bathrooms", "bathDims")} placeholder="e.g. 2" />
                </Field>
                {c.balcony && (
                  <Field id="pf-balcony" label="Balcony">
                    <SelectBox id="pf-balcony" icon={<FaDoorOpen />} options={BALCONY} value={f.balcony} onChange={changeCount("balcony", "balconyDims")} placeholder="No. of balconies" />
                  </Field>
                )}
              </div>
              <RoomDims title="Bedroom" dims={f.bedDims} onChange={setRoom("bedDims")} />
              <RoomDims title="Bathroom" dims={f.bathDims} onChange={setRoom("bathDims")} />
              {c.balcony && <RoomDims title="Balcony" dims={f.balconyDims} onChange={setRoom("balconyDims")} />}
            </>
          )}

          {c?.facing && (
            <div className="PropertyForm-grid">
              <Field id="pf-facing" label="Facing">
                <SelectBox id="pf-facing" icon={<FaCompass />} options={FACING} value={f.facing} onChange={(v) => set("facing", v)} placeholder="Select Facing" />
              </Field>
            </div>
          )}
        </Section>

        {isSell ? (
          <Section icon={<FaTag />} title="Price & Admin Settings" subtitle="Enter price, area basis for price per sq. ft., and listing visibility">
            <div className="PropertyForm-grid">
              <Field id="pf-price" label="Selling Price">
                <InputBox id="pf-price" icon={<FaRupeeSign />} inputMode="decimal" value={f.price} onChange={num("price")} placeholder="e.g. 8500000" />
                {f.price && <span className="PropertyForm-helper">₹ {inr(f.price)}</span>}
              </Field>

              {bases.length > 0 && (
                <Field id="pf-basis" label="Price Per Sq. Ft. Basis">
                  <SelectBox
                    id="pf-basis"
                    icon={<FaRulerCombined />}
                    options={bases.map((b) => b.label)}
                    value={basis?.label || ""}
                    onChange={(lbl) => {
                      const found = bases.find((b) => b.label === lbl);
                      if (found) set("priceBasis", found.k);
                    }}
                    placeholder="Choose area"
                  />
                </Field>
              )}

              <Field id="pf-psf" label="Price per Sq. Feet">
                <div className={`PropertyForm-psf ${psf ? "is-on" : ""}`}>
                  <FaRupeeSign />
                  <span>{psf ? `${inr(psf)} / sq. ft.` : "Auto-calculated"}</span>
                </div>
              </Field>
            </div>

            {!isSellEdit && (
              <>
                <div className="PropertyForm-grid PropertyForm-grid--2">
                  <Field id="pf-status" label="Listing Status">
                    <SelectBox id="pf-status" icon={<FaCheckCircle />} options={ADMIN_STATUSES} value={f.status} onChange={(v) => set("status", v)} placeholder="Select Status" />
                  </Field>
                </div>
                <div className="PropertyForm-flags">
                  <label className="PropertyForm-flagLabel">
                    <input type="checkbox" checked={f.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} />
                    <span>Featured Property</span>
                  </label>
                  <label className="PropertyForm-flagLabel">
                    <input type="checkbox" checked={f.isBestProperty} onChange={(e) => set("isBestProperty", e.target.checked)} />
                    <span>Best Property</span>
                  </label>
                  <label className="PropertyForm-flagLabel">
                    <input type="checkbox" checked={f.isNewProject} onChange={(e) => set("isNewProject", e.target.checked)} />
                    <span>New Project</span>
                  </label>
                </div>
              </>
            )}
          </Section>
        ) : (
          <Section icon={<FaTag />} title="Rent & Availability" subtitle="Monthly rent, furnishing, and availability">
            <div className="PropertyForm-grid">
              <Field id="pf-rent" label="Monthly Rent">
                <InputBox id="pf-rent" icon={<FaRupeeSign />} inputMode="decimal" value={f.rent} onChange={num("rent")} placeholder="e.g. 26000" />
              </Field>
              {!c?.noFurnish && (
                <Field id="pf-furnishing" label="Furnishing Status">
                  <SelectBox id="pf-furnishing" icon={<FaCouch />} options={FURNISH} value={f.furnishing} onChange={(v) => set("furnishing", v)} placeholder="Select Furnishing Status" />
                </Field>
              )}
              <Field id="pf-avail" label="Availability Date">
                <InputBox id="pf-avail" icon={<FaCalendarAlt />} type="date" value={f.availability} onChange={txt("availability")} />
              </Field>
            </div>
          </Section>
        )}

        {!c?.noAmenities && (
          <Section icon={<FaThLarge />} title="Facilities & Amenities" subtitle="Select features available in this property">
            <div className="PropertyForm-amenities">
              {(showAllAmenities ? AMENITIES : AMENITIES.slice(0, INITIAL_AMENITIES_COUNT)).map(({ k, i }) => {
                const on = f.amenities.includes(k);
                return (
                  <label key={k} className={`PropertyForm-amenity ${on ? "is-on" : ""}`}>
                    <input type="checkbox" checked={on} onChange={() => toggleAmenity(k)} />
                    <span className="PropertyForm-amenityCheck">{on && <FaCheck />}</span>
                    <span className="PropertyForm-amenityIcon">{i}</span>
                    <span>{k}</span>
                  </label>
                );
              })}
            </div>
            {AMENITIES.length > INITIAL_AMENITIES_COUNT && (
              <div className="PropertyForm-moreWrap">
                <button
                  type="button"
                  className="PropertyForm-moreBtn"
                  onClick={() => setShowAllAmenities((prev) => !prev)}
                >
                  <span>
                    {showAllAmenities
                      ? "Show Less"
                      : `Show More (+${AMENITIES.length - INITIAL_AMENITIES_COUNT})`}
                  </span>
                  <FaChevronDown style={{ transform: showAllAmenities ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                </button>
              </div>
            )}
          </Section>
        )}

        <Section icon={<FaCloudUploadAlt />} title="Upload Property Images" subtitle="Add clear images of the property (Max 10 files)">
          <div
            className={`PropertyForm-dropzone ${drag ? "is-drag" : ""}`}
            role="button"
            tabIndex={0}
            onClick={() => fileRef.current?.click()}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), fileRef.current?.click())}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
          >
            <FaCloudUploadAlt className="PropertyForm-dropzoneIcon" />
            <strong>Drag &amp; drop images here or <span>click to upload</span></strong>
            <small>Supports: JPG, PNG, JPEG, WEBP (Max {MAX_IMAGES} images)</small>
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
          </div>

          {f.images.length > 0 && (
            <div className="PropertyForm-previews">
              {f.images.map((img) => (
                <div className="PropertyForm-preview" key={img.id}>
                  <img src={img.url} alt="Property" />
                  <button type="button" aria-label="Remove image" onClick={() => removeImage(img.id)}>
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Section>

        <Section icon={<FaMap />} title="Floor Plans & Nearby Places" subtitle="Upload floor plans and add nearby landmarks with distance">
          <div className="PropertyForm-fpNearbyGrid">
            <div className="PropertyForm-subcard">
              <h4 className="PropertyForm-subcardTitle"><FaMap /> Floor Plans</h4>
              <label className="PropertyForm-label">Upload Floor Plans (Multiple)</label>
              <div
                className={`PropertyForm-dropzone ${fpDrag ? "is-drag" : ""}`}
                role="button"
                tabIndex={0}
                onClick={() => fpRef.current?.click()}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), fpRef.current?.click())}
                onDragOver={(e) => { e.preventDefault(); setFpDrag(true); }}
                onDragLeave={() => setFpDrag(false)}
                onDrop={(e) => { e.preventDefault(); setFpDrag(false); addFloorPlans(e.dataTransfer.files); }}
              >
                <FaCloudUploadAlt className="PropertyForm-dropzoneIcon" />
                <strong>Drag &amp; drop floor plans here or <span>click to upload</span></strong>
                <small>PNG, JPG, PDF (Max 10 MB each)</small>
                <input ref={fpRef} type="file" accept="image/png,image/jpeg,application/pdf" multiple hidden onChange={(e) => { addFloorPlans(e.target.files); e.target.value = ""; }} />
              </div>

              {f.floorPlans.length > 0 && (
                <div className="PropertyForm-previews">
                  {f.floorPlans.map((fp) => (
                    <div className="PropertyForm-preview" key={fp.id}>
                      {fp.isPdf ? (
                        <div className="PropertyForm-pdfPreview">
                          <FaFilePdf />
                          <span>{fp.name}</span>
                        </div>
                      ) : (
                        <img src={fp.url} alt={fp.name || "Floor Plan"} />
                      )}
                      <button type="button" aria-label="Remove floor plan" onClick={() => removeFloorPlan(fp.id)}>
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="PropertyForm-subcard">
              <h4 className="PropertyForm-subcardTitle"><FaMapMarkerAlt /> Nearby Places</h4>
              <label className="PropertyForm-label">Nearby Places</label>
              <div className="PropertyForm-nearbyList">
                {f.nearbyPlaces.map((place, idx) => (
                  <div className="PropertyForm-nearbyRow" key={idx}>
                    <input
                      type="text"
                      placeholder="Place name"
                      value={place.name}
                      onChange={(e) => updateNearbyPlace(idx, "name", e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="0 km"
                      value={place.distance}
                      onChange={(e) => updateNearbyPlace(idx, "distance", e.target.value)}
                    />
                    <button
                      type="button"
                      className="PropertyForm-nearbyDel"
                      aria-label="Remove nearby place"
                      onClick={() => removeNearbyPlace(idx)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" className="PropertyForm-addNearbyBtn" onClick={addNearbyPlace}>
                <FaPlus /> Add Nearby Place
              </button>
            </div>
          </div>

          <div className="PropertyForm-subcard" style={{ marginTop: "14px" }}>
            <h4 className="PropertyForm-subcardTitle"><FaFilePdf /> Upload Brochure (PDF)</h4>
            <div className="PropertyForm-dropzone" role="button" tabIndex={0} onClick={() => brochureRef.current?.click()}>
              <FaFilePdf className="PropertyForm-dropzoneIcon" />
              <strong>{f.brochurePdf ? f.brochurePdf.name : <>Click to upload <span>Property Brochure PDF</span></>}</strong>
              <small>Supports: PDF only (Max 15 MB) — used for Download Brochure on property page</small>
              <input
                ref={brochureRef}
                type="file"
                accept="application/pdf"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file && file.type === "application/pdf") {
                    set("brochurePdf", { file, name: file.name });
                  }
                  e.target.value = "";
                }}
              />
            </div>
            {f.brochurePdf && (
              <div className="PropertyForm-previews">
                <div className="PropertyForm-preview" style={{ width: "200px" }}>
                  <div className="PropertyForm-pdfPreview">
                    <FaFilePdf />
                    <span>{f.brochurePdf.name}</span>
                  </div>
                  <button type="button" aria-label="Remove brochure" onClick={() => set("brochurePdf", null)}>
                    <FaTimes />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={{ marginTop: "14px" }}>
            <Field id="pf-youtube" label="YouTube Video Link (Optional)">
              <InputBox
                id="pf-youtube"
                icon={<FaYoutube />}
                type="url"
                value={f.youtubeUrl}
                onChange={txt("youtubeUrl")}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </Field>
          </div>
        </Section>

        <Section icon={<FaUser />} title="Owner / Contact Information" subtitle="Owner or seller contact details">
          <div className="PropertyForm-grid">
            <Field id="pf-name" label="Full Name">
              <InputBox id="pf-name" icon={<FaUser />} value={f.name} onChange={txt("name")} placeholder="Enter owner name" />
            </Field>
            <Field id="pf-mobile" label="Mobile Number">
              <InputBox id="pf-mobile" icon={<FaPhoneAlt />} inputMode="numeric" maxLength={15} value={f.mobile} onChange={(e) => set("mobile", e.target.value.replace(/[^\d+ ]/g, ""))} placeholder="Enter mobile number" />
            </Field>
            <Field id="pf-email" label="Email Address">
              <InputBox id="pf-email" icon={<FaEnvelope />} type="email" value={f.email} onChange={txt("email")} placeholder="Enter email address" />
            </Field>
          </div>
        </Section>
      </form>
    </div>
  );
};

export default Property;
