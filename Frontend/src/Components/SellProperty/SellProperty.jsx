import React, { useState, useRef, useEffect } from 'react';
import {
  FaHome, FaKey, FaMapMarkerAlt, FaRulerCombined, FaBed, FaBath, FaRupeeSign, FaShieldAlt,
  FaBolt, FaHandshake, FaHeadset, FaCloudUploadAlt, FaUser, FaPhoneAlt, FaEnvelope, FaLock,
  FaPaperPlane, FaCar, FaDumbbell, FaSwimmingPool, FaTree, FaChild, FaArrowsAltV,
  FaCouch, FaCompass, FaFileContract, FaChevronDown, FaChevronLeft,
  FaChevronRight, FaCalendarAlt, FaTimes, FaCheck, FaFileAlt, FaBuilding, FaTag, FaThLarge,
  FaTint, FaArrowRight, FaCheckCircle, FaLayerGroup, FaLaptop, FaPlaceOfWorship, FaGamepad,
  FaWater, FaVideo, FaParking, FaPhoneSquareAlt, FaPaw, FaCamera, FaChargingStation,
  FaUniversity, FaPowerOff, FaMountain, FaArchway, FaSort, FaWheelchair, FaSpa,
  FaCloud, FaCloudRain, FaRecycle, FaSeedling, FaFireExtinguisher,
  FaMap, FaTrash, FaPlus, FaFilePdf, FaDoorOpen, FaMapMarkedAlt, FaBriefcase, FaYoutube,
} from 'react-icons/fa';
import './SellProperty.css';
import { API_ENDPOINTS } from '../../config/api';
import RentPropertyForm from './RentPropertyForm';
import sellImg from '../../assets/sell-1.jpg';
import rentImg from '../../assets/rent-1.jpg'; // add this image, or point it to sell-1.png

/* ---------- static data ---------- */
const TYPES = ['Apartment', 'Independent House', 'Villa / Duplex', 'Plot / Land', 'Shop', 'Office'];
const CATEGORIES = ['Residential', 'Commercial', 'Industrial', 'Agricultural'];
const CATEGORIES_3 = ['Residential', 'Commercial', 'Industrial'];
const COUNTS = ['1', '2', '3', '4', '5', '6'];
const BHK = ['1BHK', '2BHK', '2.5BHK', '3BHK', '3.5BHK', '4BHK', '4.5BHK'];
const BALCONY = ['0', '1', '2', '3', '4'];
const FACING = ['North', 'South', 'East', 'West', 'North-East', 'North-West', 'South-East', 'South-West'];
const FURNISH = ['Unfurnished', 'Semi-furnished', 'Fully furnished'];
const LAND_USE = ['Gharabadi', 'Homestead', 'Agricultural', 'Commercial', 'Industrial', 'Orchard / Plantation', 'Other'];
const OFFICE_TYPES = ['Room Type', 'Hall Type'];
const AREA_FIELDS = { superArea: 'Super Built-up Area', builtArea: 'Built-up Area', carpetArea: 'Carpet Area' };

/* what each property type needs */
const HOUSE = { cat: 'Residential', plot: true, areas: ['builtArea'], rooms: true, facing: true };
const CFG = {
  Apartment: { cat: 'Residential', areas: ['superArea', 'builtArea', 'carpetArea'], balcony: true, rooms: true, facing: true },
  'Independent House': HOUSE,
  'Villa / Duplex': HOUSE,
  'Plot / Land': { catOptions: CATEGORIES, land: true, facing: true, noFurnish: true, noAmenities: true },
  Shop: { catOptions: CATEGORIES_3, areas: ['superArea', 'builtArea', 'carpetArea'], facing: true },
  Office: { catOptions: CATEGORIES_3, areas: ['superArea', 'builtArea', 'carpetArea'], office: true },
};

const AMENITIES = [
  { k: 'Swimming Pool', i: <FaSwimmingPool /> },
  { k: 'Children Play Area', i: <FaChild /> },
  { k: 'Coworking Space', i: <FaLaptop /> },
  { k: 'Elevated Podium Garden', i: <FaTree /> },
  { k: 'Lift', i: <FaArrowsAltV /> },
  { k: 'Temple', i: <FaPlaceOfWorship /> },
  { k: 'Indoor Games', i: <FaGamepad /> },
  { k: "Kids' Pool", i: <FaWater /> },
  { k: 'Video Door Phones', i: <FaVideo /> },
  { k: 'Reserved Parking', i: <FaParking /> },
  { k: 'Intercom', i: <FaPhoneSquareAlt /> },
  { k: 'Pet Friendly', i: <FaPaw /> },
  { k: 'Security', i: <FaShieldAlt /> },
  { k: 'CCTV Camera', i: <FaCamera /> },
  { k: 'Guest Parking', i: <FaCar /> },
  { k: 'EV Charging', i: <FaChargingStation /> },
  { k: 'Multipurpose Hall', i: <FaUniversity /> },
  { k: 'Club House', i: <FaCheckCircle /> },
  { k: 'Power Backup', i: <FaPowerOff /> },
  { k: 'Landscape', i: <FaMountain /> },
  { k: 'Grand Entrance', i: <FaArchway /> },
  { k: 'High Speed Lift', i: <FaSort /> },
  { k: 'Earthquake-Resistant Structure', i: <FaBuilding /> },
  { k: 'Senior Citizen Seating', i: <FaWheelchair /> },
  { k: 'Yoga', i: <FaSpa /> },
  { k: 'Society Office', i: <FaHome /> },
  { k: 'Sky Lounge', i: <FaCloud /> },
  { k: 'Rainwater Harvesting', i: <FaCloudRain /> },
  { k: 'Sewage Treatment Plant', i: <FaRecycle /> },
  { k: 'Gym', i: <FaDumbbell /> },
  { k: 'Garden', i: <FaSeedling /> },
  { k: 'Water Supply', i: <FaTint /> },
  { k: 'Fire Safety', i: <FaFireExtinguisher /> },
  { k: 'Parking', i: <FaParking /> },
  { k: 'Gated Community', i: <FaShieldAlt /> },
];
const WHY = [
  { i: <FaShieldAlt />, t: 'Trusted & Secure', d: 'Your data is always safe with us' },
  { i: <FaBolt />, t: 'Quick Listing', d: 'Get listed in minutes' },
  { i: <FaHandshake />, t: 'Better Reach', d: 'Connect with genuine buyers or tenants' },
  { i: <FaHeadset />, t: 'Expert Support', d: 'Our team is always here to help' },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MAX_IMAGES = 10;
const MAX_SIZE = 5 * 1024 * 1024;
const INITIAL_AMENITIES_COUNT = 12; // 2 rows of 6 on desktop

const initial = {
  title: '', location: '', description: '', type: '', category: '',
  superArea: '', builtArea: '', carpetArea: '', balcony: '',
  plotL: '', plotB: '', plotArea: '', landUse: '', officeType: '',
  bedrooms: '', bathrooms: '', bedDims: [], bathDims: [], balconyDims: [], totalUnits: '', unitConfigs: [], facing: '', furnishing: '',
  price: '', priceBasis: '', rent: '', rera: '', availability: '',
  amenities: [], images: [], floorPlans: [], brochurePdf: null, youtubeUrl: '',
  nearbyPlaces: [{ name: '', distance: '' }],
  name: '', mobile: '', email: '',
};

/* ---------- helpers ---------- */
const pad = (n) => String(n).padStart(2, '0');
const toISO = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const fmtDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`;
};
const clean = (v) => v.replace(/[^0-9.]/g, '');
const calc = (l, b) => {
  const r = parseFloat(l) * parseFloat(b);
  return Number.isFinite(r) && r > 0 ? String(parseFloat(r.toFixed(2))) : '';
};
const resize = (arr, n) => Array.from({ length: n }, (_, i) => arr[i] || { l: '', b: '' });
const inr = (n) => Number(n).toLocaleString('en-IN');

/* areas the seller can price against */
const getBases = (f) => {
  const c = CFG[f.type];
  if (!c) return [];
  const list = [];
  (c.areas || []).forEach((k) => {
    if (parseFloat(f[k]) > 0) list.push({ k, label: AREA_FIELDS[k], val: parseFloat(f[k]) });
  });
  if ((c.plot || c.land) && parseFloat(f.plotArea) > 0) {
    list.push({ k: 'plotArea', label: c.land ? 'Land Area' : 'Plot Size', val: parseFloat(f.plotArea) });
  }
  return list.map((b) => ({ ...b, text: `${b.label} · ${inr(b.val)} sq ft` }));
};
const pickBasis = (f, bases) =>
  bases.find((b) => b.k === f.priceBasis) || (bases.length === 1 ? bases[0] : null);

const useClickOutside = (cb) => {
  const ref = useRef(null);
  useEffect(() => {
    const down = (e) => ref.current && !ref.current.contains(e.target) && cb();
    const key = (e) => e.key === 'Escape' && cb();
    document.addEventListener('mousedown', down);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('mousedown', down);
      document.removeEventListener('keydown', key);
    };
  }, []); // eslint-disable-line
  return ref;
};

const validate = (mode, f) => {
  const e = {};
  const c = CFG[f.type];
  const req = (k, m) => { if (!String(f[k]).trim()) e[k] = m; };
  req('title', 'Enter a property title');
  req('location', 'Enter the location');
  req('type', 'Select a property type');
  if (c) {
    req('category', 'Select a category');
    if (c.areas?.includes('builtArea')) req('builtArea', 'Enter the built-up area');
    if (c.plot) req('plotArea', 'Enter plot length and breadth');
    if (c.land) { req('plotArea', 'Enter the land area'); req('landUse', 'Select land use'); }
    if (c.office) req('officeType', 'Select office type');
    if (c.rooms) { req('bedrooms', 'Select bedrooms'); req('bathrooms', 'Select bathrooms'); }
    if (c.facing) req('facing', 'Select facing');
  }
  if (mode === 'sell') {
    req('price', 'Enter the selling price');
    const bases = getBases(f);
    if (f.price && bases.length > 1 && !pickBasis(f, bases)) e.priceBasis = 'Choose the area for price per sq. ft.';
  } else {
    if (c && !c.noFurnish) req('furnishing', 'Select furnishing status');
    req('rent', 'Enter the monthly rent');
    req('availability', 'Select an available-from date');
  }
  req('name', 'Enter your full name');
  if (!/^[6-9]\d{9}$/.test(f.mobile)) e.mobile = 'Enter a valid 10-digit mobile number';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address';
  if (!f.images.length) e.images = 'Add at least one image of the property';
  return e;
};

/* ---------- small building blocks ---------- */
const Field = ({ id, label, required, error, className = '', children }) => (
  <div className={`SellProperty-field ${error ? 'SellProperty-field--error' : ''} ${className}`}>
    <label className="SellProperty-label" htmlFor={id}>
      {label}{required && <span className="SellProperty-req">*</span>}
    </label>
    {children}
    {error && <span className="SellProperty-error" role="alert">{error}</span>}
  </div>
);

const InputBox = ({ icon, suffix, error, ...props }) => (
  <div className={`SellProperty-input ${error ? 'SellProperty-input--error' : ''}`}>
    {icon && <span className="SellProperty-input-icon">{icon}</span>}
    <input {...props} />
    {suffix && <span className="SellProperty-suffix">{suffix}</span>}
  </div>
);

const Section = ({ icon, title, subtitle, children }) => (
  <section className="SellProperty-section">
    <div className="SellProperty-section-head">
      <span className="SellProperty-section-icon">{icon}</span>
      <div>
        <h3 className="SellProperty-section-title">{title}</h3>
        {subtitle && <p className="SellProperty-section-sub">{subtitle}</p>}
      </div>
    </div>
    {children}
  </section>
);

const Locked = ({ icon, value }) => (
  <div className="SellProperty-locked">
    <span className="SellProperty-input-icon">{icon}</span>
    <span className="SellProperty-locked-value">{value}</span>
    <em><FaLock /> Auto-selected</em>
  </div>
);

/* length x breadth = area row */
const DimRow = ({ label, l, b, onL, onB, area }) => (
  <div className="SellProperty-dim">
    {label && <span className="SellProperty-dim-label">{label}</span>}
    <InputBox suffix="ft" inputMode="decimal" placeholder="Length" aria-label={`${label || 'Plot'} length`} value={l} onChange={(e) => onL(clean(e.target.value))} />
    <span className="SellProperty-dim-x">×</span>
    <InputBox suffix="ft" inputMode="decimal" placeholder="Breadth" aria-label={`${label || 'Plot'} breadth`} value={b} onChange={(e) => onB(clean(e.target.value))} />
    <span className="SellProperty-dim-eq">=</span>
    <div className={`SellProperty-dim-result ${area ? 'SellProperty-dim-result--on' : ''}`}>
      {area ? `${inr(area)} sq ft` : '— sq ft'}
    </div>
  </div>
);

const RoomDims = ({ title, dims, onChange }) => (dims.length ? (
  <div className="SellProperty-rooms">
    <div className="SellProperty-rooms-head">
      <strong>{title} Dimensions</strong>
      <small>Enter length × breadth of each room (in feet)</small>
    </div>
    {dims.map((d, i) => (
      <DimRow key={i} label={`${title} ${i + 1}`} l={d.l} b={d.b} area={calc(d.l, d.b)}
        onL={(v) => onChange(i, 'l', v)} onB={(v) => onChange(i, 'b', v)} />
    ))}
  </div>
) : null);

/* ---------- premium dropdown ---------- */
const Dropdown = ({ id, options, value, onChange, placeholder, icon, error, variant }) => {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const ref = useClickOutside(() => setOpen(false));
  const toggle = () => {
    setOpen((o) => !o);
    setHi(Math.max(0, options.indexOf(value)));
  };
  const pick = (o) => { onChange(o); setOpen(false); };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      open ? setHi((i) => Math.min(options.length - 1, i + 1)) : toggle();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHi((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open && hi >= 0 ? pick(options[hi]) : toggle();
    }
  };
  return (
    <div className={`SellProperty-dropdown ${variant ? `SellProperty-dropdown--${variant}` : ''}`} ref={ref}>
      <button
        type="button" id={id} aria-haspopup="listbox" aria-expanded={open}
        className={`SellProperty-dropdown-btn ${error ? 'SellProperty-input--error' : ''} ${open ? 'SellProperty-dropdown-btn--open' : ''}`}
        onClick={toggle} onKeyDown={onKey}
      >
        {icon && <span className="SellProperty-input-icon">{icon}</span>}
        <span className={value ? 'SellProperty-dropdown-value' : 'SellProperty-dropdown-placeholder'}>
          {value || placeholder}
        </span>
        <FaChevronDown className="SellProperty-dropdown-chevron" />
      </button>
      {open && (
        <ul className="SellProperty-dropdown-list" role="listbox">
          {options.map((o, i) => (
            <li
              key={o} role="option" aria-selected={o === value}
              className={`SellProperty-dropdown-option ${i === hi ? 'SellProperty-dropdown-option--active' : ''} ${o === value ? 'SellProperty-dropdown-option--selected' : ''}`}
              onMouseEnter={() => setHi(i)} onClick={() => pick(o)}
            >
              {o}{o === value && <FaCheck />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const MultiSelectUnits = ({ id, icon, options, value = [], onChange, placeholder }) => {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false));

  const toggleItem = (opt) => {
    const exists = value.some((item) => item.type === opt);
    if (exists) {
      onChange(value.filter((item) => item.type !== opt));
    } else {
      onChange([...value, { type: opt, quantity: '' }]);
    }
  };

  const updateQty = (opt, qty) => {
    const cleanQty = String(qty || '').replace(/\D/g, '');
    onChange(value.map((item) => (item.type === opt ? { ...item, quantity: cleanQty } : item)));
  };

  const removeItem = (opt) => {
    onChange(value.filter((item) => item.type !== opt));
  };

  const summary =
    value.length > 0
      ? value.map((u) => (u.quantity ? `${u.type} (${u.quantity})` : u.type)).join(', ')
      : '';

  return (
    <div className="SellProperty-dropdown" ref={ref}>
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`SellProperty-dropdown-btn ${open ? 'SellProperty-dropdown-btn--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
      >
        {icon && <span className="SellProperty-input-icon">{icon}</span>}
        <span className={summary ? 'SellProperty-dropdown-value' : 'SellProperty-dropdown-placeholder'}>
          {summary || placeholder}
        </span>
        <FaChevronDown className="SellProperty-dropdown-chevron" />
      </button>

      {open && (
        <ul className="SellProperty-dropdown-list" role="listbox" aria-multiselectable="true">
          {options.map((opt) => {
            const isSelected = value.some((item) => item.type === opt);
            return (
              <li
                key={opt}
                role="option"
                aria-selected={isSelected}
                className={`SellProperty-dropdown-option ${isSelected ? 'SellProperty-dropdown-option--selected' : ''}`}
                onClick={() => toggleItem(opt)}
              >
                <span className="SellProperty-multiLeft">
                  <span className={`SellProperty-multiCheck ${isSelected ? 'is-on' : ''}`}>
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
        <div className="SellProperty-unitList">
          {value.map((u) => (
            <div className="SellProperty-unitItem" key={u.type}>
              <span className="SellProperty-unitLabel">{u.type}</span>
              <div className="SellProperty-unitQtyWrap">
                <input
                  type="text"
                  inputMode="numeric"
                  className="SellProperty-unitQty"
                  placeholder="Qty"
                  aria-label={`${u.type} quantity`}
                  value={u.quantity}
                  onChange={(e) => updateQty(u.type, e.target.value)}
                />
                <span className="SellProperty-unitSuffix">Units</span>
              </div>
              <button
                type="button"
                className="SellProperty-unitDel"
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

/* ---------- premium calendar ---------- */
const DatePicker = ({ id, value, onChange, placeholder, error }) => {
  const now = new Date();
  const todayISO = toISO(now.getFullYear(), now.getMonth(), now.getDate());
  const base = value ? new Date(`${value}T00:00:00`) : now;
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ y: base.getFullYear(), m: base.getMonth() });
  const ref = useClickOutside(() => setOpen(false));
  const first = new Date(view.y, view.m, 1).getDay();
  const total = new Date(view.y, view.m + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  const atMin = view.y === now.getFullYear() && view.m === now.getMonth();
  const shift = (n) => setView((v) => {
    const d = new Date(v.y, v.m + n, 1);
    return { y: d.getFullYear(), m: d.getMonth() };
  });
  const pick = (iso) => { onChange(iso); setOpen(false); };
  return (
    <div className="SellProperty-datepicker" ref={ref}>
      <button
        type="button" id={id} aria-haspopup="dialog" aria-expanded={open}
        className={`SellProperty-dropdown-btn ${error ? 'SellProperty-input--error' : ''} ${open ? 'SellProperty-dropdown-btn--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="SellProperty-input-icon"><FaCalendarAlt /></span>
        <span className={value ? 'SellProperty-dropdown-value' : 'SellProperty-dropdown-placeholder'}>
          {value ? fmtDate(value) : placeholder}
        </span>
        <FaChevronDown className="SellProperty-dropdown-chevron" />
      </button>
      {open && (
        <div className="SellProperty-calendar" role="dialog" aria-label="Choose date">
          <div className="SellProperty-cal-head">
            <button type="button" className="SellProperty-cal-nav" onClick={() => shift(-1)} disabled={atMin} aria-label="Previous month"><FaChevronLeft /></button>
            <span className="SellProperty-cal-title">{MONTHS[view.m]} {view.y}</span>
            <button type="button" className="SellProperty-cal-nav" onClick={() => shift(1)} aria-label="Next month"><FaChevronRight /></button>
          </div>
          <div className="SellProperty-cal-week">{DAYS.map((d) => <span key={d}>{d}</span>)}</div>
          <div className="SellProperty-cal-days">
            {cells.map((d, i) => {
              if (!d) return <span key={`e${i}`} />;
              const iso = toISO(view.y, view.m, d);
              const past = iso < todayISO;
              return (
                <button
                  type="button" key={iso} disabled={past} onClick={() => pick(iso)}
                  className={`SellProperty-cal-day ${iso === todayISO ? 'SellProperty-cal-day--today' : ''} ${iso === value ? 'SellProperty-cal-day--selected' : ''}`}
                >{d}</button>
              );
            })}
          </div>
          <div className="SellProperty-cal-foot">
            <button type="button" onClick={() => pick('')}>Clear</button>
            <button type="button" onClick={() => pick(todayISO)}>Today</button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- main component ---------- */
const SellProperty = ({ onSubmit }) => {
  const [mode, setMode] = useState('sell');
  const [forms, setForms] = useState({ sell: { ...initial }, rent: { ...initial } });
  const [errors, setErrors] = useState({});
  const [locationsList, setLocationsList] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedPincode, setSelectedPincode] = useState('');
  const [loadingLocations, setLoadingLocations] = useState(true);
  const [imgError, setImgError] = useState('');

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
        console.error('Failed to fetch active locations:', err);
      } finally {
        if (active) setLoadingLocations(false);
      }
    };
    fetchLocations();
    return () => {
      active = false;
    };
  }, []);
  const [fpError, setFpError] = useState('');
  const [drag, setDrag] = useState(false);
  const [fpDrag, setFpDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const fileRef = useRef(null);
  const fpRef = useRef(null);
  const brochureRef = useRef(null);
  const formRef = useRef(null);

  const f = forms[mode];
  const isSell = mode === 'sell';
  const c = CFG[f.type];

  const patch = (o) => {
    setForms((p) => ({ ...p, [mode]: { ...p[mode], ...o } }));
    setErrors((p) => {
      const n = { ...p };
      Object.keys(o).forEach((k) => delete n[k]);
      return n;
    });
    setDone(false);
  };
  const set = (k, v) => patch({ [k]: v });
  const num = (k) => (e) => set(k, clean(e.target.value));
  const txt = (k) => (e) => set(k, e.target.value);
  const err = (k) => errors[k];

  const switchMode = (m) => {
    setMode(m); setErrors({}); setImgError(''); setDone(false);
  };

  /* property type: reset type-specific fields and auto-pick category */
  const changeType = (v) => {
    const cfg = CFG[v];
    patch({
      type: v, category: cfg.cat || '',
      superArea: '', builtArea: '', carpetArea: '', balcony: '',
      plotL: '', plotB: '', plotArea: '', landUse: '', officeType: '',
      bedrooms: '', bathrooms: '', bedDims: [], bathDims: [], balconyDims: [], priceBasis: '',
    });
  };

  const changeCount = (kind, dimsKey) => (v) =>
    patch({ [kind]: v, [dimsKey]: resize(f[dimsKey], parseInt(v, 10)) });

  const setRoom = (dimsKey) => (i, key, val) =>
    set(dimsKey, f[dimsKey].map((d, idx) => (idx === i ? { ...d, [key]: val } : d)));

  const setPlotDim = (k, v) => {
    const n = { plotL: f.plotL, plotB: f.plotB, [k]: v };
    const both = n.plotL && n.plotB;
    const area = both ? calc(n.plotL, n.plotB) : (c?.land ? f.plotArea : '');
    patch({ [k]: v, plotArea: area });
  };

  const toggleAmenity = (k) =>
    set('amenities', f.amenities.includes(k) ? f.amenities.filter((a) => a !== k) : [...f.amenities, k]);

  const addFiles = (list) => {
    const next = [...f.images];
    let msg = '';
    Array.from(list).forEach((file) => {
      if (!/^image\/(jpe?g|png)$/.test(file.type)) msg = 'Only JPG, JPEG and PNG images are allowed.';
      else if (file.size > MAX_SIZE) msg = `${file.name} is larger than 5 MB.`;
      else if (next.length >= MAX_IMAGES) msg = 'You can upload up to 10 images.';
      else next.push({ id: `${file.name}-${file.size}-${Math.random()}`, file, url: URL.createObjectURL(file) });
    });
    setImgError(msg);
    set('images', next);
  };
  const removeImage = (id) => {
    const img = f.images.find((x) => x.id === id);
    if (img) URL.revokeObjectURL(img.url);
    set('images', f.images.filter((x) => x.id !== id));
  };

  const addFloorPlans = (list) => {
    const next = [...f.floorPlans];
    let msg = '';
    const maxFpSize = 10 * 1024 * 1024;
    Array.from(list).forEach((file) => {
      const okType = /^image\/(jpe?g|png|webp)$/.test(file.type) || file.type === 'application/pdf';
      if (!okType) msg = 'Floor plans must be PNG, JPG, or PDF.';
      else if (file.size > maxFpSize) msg = `${file.name} is larger than 10 MB.`;
      else if (next.length >= MAX_IMAGES) msg = 'You can upload up to 10 floor plans.';
      else next.push({
        id: `${file.name}-${file.size}-${Math.random()}`,
        file,
        isPdf: file.type === 'application/pdf',
        url: URL.createObjectURL(file),
      });
    });
    setFpError(msg);
    set('floorPlans', next);
  };
  const removeFloorPlan = (id) => {
    const fp = f.floorPlans.find((x) => x.id === id);
    if (fp) URL.revokeObjectURL(fp.url);
    set('floorPlans', f.floorPlans.filter((x) => x.id !== id));
  };

  const updateNearbyPlace = (idx, key, val) => {
    const next = f.nearbyPlaces.map((item, i) => (i === idx ? { ...item, [key]: val } : item));
    set('nearbyPlaces', next);
  };
  const addNearbyPlace = () => {
    set('nearbyPlaces', [...f.nearbyPlaces, { name: '', distance: '' }]);
  };
  const removeNearbyPlace = (idx) => {
    const next = f.nearbyPlaces.filter((_, i) => i !== idx);
    set('nearbyPlaces', next.length ? next : [{ name: '', distance: '' }]);
  };
  /* price per sq. ft. */
  const bases = getBases(f);
  const basis = pickBasis(f, bases);
  const psf = basis && parseFloat(f.price) > 0 ? Math.round(parseFloat(f.price) / basis.val) : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(mode, f);
    setErrors(v);
    if (Object.keys(v).length) {
      setTimeout(() => formRef.current?.querySelector('.SellProperty-field--error')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0);
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('listingType', mode);
      fd.append('title', f.title);
      fd.append('location', f.location);
      fd.append('description', f.description);
      fd.append('propertyType', f.type);
      fd.append('category', f.category);
      fd.append('area', f.builtArea || f.plotArea || '');
      fd.append('superArea', f.superArea);
      fd.append('builtArea', f.builtArea);
      fd.append('carpetArea', f.carpetArea);
      fd.append('balcony', f.balcony);
      fd.append('plotLength', f.plotL);
      fd.append('plotBreadth', f.plotB);
      fd.append('plotArea', f.plotArea);
      fd.append('landUse', f.landUse);
      fd.append('officeType', f.officeType);
      fd.append('bedrooms', f.bedrooms);
      fd.append('bathrooms', f.bathrooms);
      fd.append('bedroomDims', JSON.stringify(f.bedDims));
      fd.append('bathroomDims', JSON.stringify(f.bathDims));
      fd.append('facing', f.facing);
      fd.append('furnishing', f.furnishing);
      fd.append('price', f.price);
      fd.append('priceBasis', isSell && basis ? basis.label : '');
      fd.append('rent', f.rent);
      fd.append('psf', isSell ? String(psf) : '');
      fd.append('rera', f.rera);
      const cleanUnits = (f.unitConfigs || []).filter((u) => u && u.type);
      const totalUnitsSummary =
        cleanUnits.length > 0
          ? cleanUnits.map((u) => (u.quantity ? `${u.type} (${u.quantity})` : u.type)).join(', ')
          : f.totalUnits;
      const totalHousesSum = cleanUnits.reduce((sum, u) => sum + (parseInt(u.quantity, 10) || 0), 0);

      fd.append('totalUnits', totalUnitsSummary);
      fd.append('unitConfigs', JSON.stringify(cleanUnits));
      if (totalHousesSum > 0) {
        fd.append('houses', String(totalHousesSum));
      }
      fd.append('balconyDims', JSON.stringify(f.balconyDims));
      fd.append('availability', f.availability);
      fd.append('amenities', JSON.stringify(f.amenities || []));
      fd.append('nearbyPlaces', JSON.stringify(f.nearbyPlaces || []));
      fd.append('youtubeUrl', (f.youtubeUrl || '').trim());
      fd.append('ownerName', f.name);
      fd.append('phone', f.mobile);
      fd.append('email', f.email);
      f.images.forEach((x) => {
        if (x.file) fd.append('images', x.file);
      });
      f.floorPlans.forEach((x) => {
        if (x.file) fd.append('floorPlans', x.file);
      });
      if (f.brochurePdf?.file) {
        fd.append('brochurePdf', f.brochurePdf.file);
      }

      if (onSubmit) {
        await onSubmit({ listingType: mode, ...f, pricePerSqft: psf, images: f.images.map((x) => x.file) });
      } else {
        const res = await fetch(API_ENDPOINTS.SELL_RENT, { method: 'POST', body: fd });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || 'Failed to submit property');
        }
      }
      f.images.forEach((x) => URL.revokeObjectURL(x.url));
      f.floorPlans.forEach((x) => URL.revokeObjectURL(x.url));
      setForms((p) => ({ ...p, [mode]: { ...initial } }));
      setDone(true);
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (errSubmit) {
      alert(errSubmit.message || 'Failed to submit property. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  /* reusable area input */
  const areaField = (k) => (
    <Field key={k} id={`sp-${k}`} label={AREA_FIELDS[k]} required={k === 'builtArea'} error={err(k)}>
      <InputBox id={`sp-${k}`} icon={<FaRulerCombined />} suffix="Sq. Ft." inputMode="decimal" value={f[k]}
        onChange={num(k)} error={err(k)} placeholder="e.g. 1200" />
    </Field>
  );

  return (
    <div className="SellProperty">
      <div className="SellProperty-tabs" role="tablist" aria-label="Listing type">
        <button type="button" role="tab" aria-selected={isSell}
          className={`SellProperty-tab ${isSell ? 'SellProperty-tab--active' : ''}`} onClick={() => switchMode('sell')}>
          <FaHome /> Sale Property
        </button>
        <button type="button" role="tab" aria-selected={!isSell}
          className={`SellProperty-tab ${!isSell ? 'SellProperty-tab--active' : ''}`} onClick={() => switchMode('rent')}>
          <FaKey /> Rent Property
        </button>
      </div>

      <div className="SellProperty-layout">
        {!isSell ? (
          <RentPropertyForm />
        ) : (
        <form className="SellProperty-card" ref={formRef} onSubmit={handleSubmit} noValidate>
          {done && (
            <div className="SellProperty-success" role="status">
              <FaCheckCircle />
              <span>Your property has been submitted. Our team will contact you shortly.</span>
            </div>
          )}

          <Section icon={<FaFileAlt />} title="Basic Information" subtitle="Tell us about your property">
            <div className="SellProperty-grid SellProperty-grid--2">
              <Field id="sp-title" label="Property Title" required error={err('title')}>
                <InputBox id="sp-title" icon={<FaHome />} value={f.title} onChange={txt('title')} error={err('title')}
                  placeholder={isSell ? 'e.g. 3 BHK Luxury Home' : 'e.g. 3 BHK Luxury Apartment'} />
              </Field>
              <Field id="sp-state" label="State" required error={err('location')}>
                <Dropdown
                  id="sp-state"
                  icon={<FaMapMarkerAlt />}
                  options={Array.from(new Set(locationsList.map((l) => l.state).filter(Boolean))).sort((a, b) => a.localeCompare(b))}
                  value={selectedState}
                  onChange={(nextState) => {
                    setSelectedState(nextState);
                    setSelectedCity('');
                    setSelectedArea('');
                    setSelectedPincode('');
                    set('location', '');
                  }}
                  placeholder={loadingLocations ? 'Loading states...' : 'Select State'}
                  error={err('location') && !selectedState ? err('location') : ''}
                />
              </Field>
            </div>
            <div className="SellProperty-grid SellProperty-grid--2">
              <Field id="sp-city" label="City" required error={err('location')}>
                <Dropdown
                  id="sp-city"
                  icon={<FaMapMarkerAlt />}
                  options={
                    selectedState
                      ? Array.from(
                          new Set(
                            locationsList
                              .filter((l) => l.state === selectedState)
                              .map((l) => l.city)
                              .filter(Boolean)
                          )
                        ).sort((a, b) => a.localeCompare(b))
                      : []
                  }
                  value={selectedCity}
                  onChange={(nextCity) => {
                    setSelectedCity(nextCity);
                    setSelectedArea('');
                    setSelectedPincode('');
                    set('location', '');
                  }}
                  placeholder={selectedState ? 'Select City' : 'Select State first'}
                  error={err('location') && !selectedCity ? err('location') : ''}
                />
              </Field>
              <Field id="sp-location" label="Area / Locality" required error={err('location')}>
                <Dropdown
                  id="sp-location"
                  icon={<FaMapMarkerAlt />}
                  options={
                    selectedState && selectedCity
                      ? Array.from(
                          new Set(
                            locationsList
                              .filter((l) => l.state === selectedState && l.city === selectedCity)
                              .map((l) => l.area)
                              .filter(Boolean)
                          )
                        ).sort((a, b) => a.localeCompare(b))
                      : []
                  }
                  value={selectedArea}
                  onChange={(nextArea) => {
                    setSelectedArea(nextArea);
                    const match = locationsList.find(
                      (l) => l.state === selectedState && l.city === selectedCity && l.area === nextArea
                    );
                    const pin = match?.pincode || '';
                    setSelectedPincode(pin);
                    set(
                      'location',
                      [nextArea, selectedCity, selectedState].filter(Boolean).join(', ') +
                        (pin ? ` - ${pin}` : '')
                    );
                  }}
                  placeholder={selectedCity ? 'Select Area / Locality' : 'Select City first'}
                  error={err('location')}
                />
              </Field>
            </div>
            <div className="SellProperty-grid SellProperty-grid--2">
              <Field id="sp-pincode" label="Pincode">
                <InputBox
                  id="sp-pincode"
                  icon={<FaMapMarkerAlt />}
                  value={selectedPincode}
                  readOnly
                  placeholder="Auto-filled from Area / Locality"
                />
              </Field>
              <div />
            </div>
            <div className="SellProperty-grid SellProperty-grid--2">
              <Field id="sp-units" label="Total Units">
                <MultiSelectUnits
                  id="sp-units"
                  icon={<FaBuilding />}
                  options={BHK}
                  value={f.unitConfigs}
                  onChange={(next) => set('unitConfigs', next)}
                  placeholder="Select BHK & Quantities (Multiple)"
                />
              </Field>
              <Field id="sp-rera" label="RERA Number (Optional)">
                <InputBox id="sp-rera" icon={<FaFileContract />} value={f.rera} onChange={txt('rera')}
                  placeholder="e.g. CD/2024/000123" />
              </Field>
            </div>
            <Field id="sp-desc" label="Description">
              <textarea id="sp-desc" className="SellProperty-textarea" rows={3} value={f.description}
                onChange={txt('description')} placeholder="Write detailed description about your property..." />
            </Field>
          </Section>

          <Section icon={<FaBuilding />} title="Property Details" subtitle="Provide property specifications">
            <div className="SellProperty-grid">
              <Field id="sp-type" label="Property Type" required error={err('type')}>
                <Dropdown id="sp-type" icon={<FaHome />} options={TYPES} value={f.type} onChange={changeType}
                  placeholder="Select Property Type" error={err('type')} />
              </Field>

              {c && (
                <Field id="sp-category" label="Category" required={!c.cat} error={err('category')}>
                  {c.cat ? (
                    <Locked icon={<FaLayerGroup />} value={c.cat} />
                  ) : (
                    <Dropdown id="sp-category" icon={<FaLayerGroup />} options={c.catOptions} value={f.category}
                      onChange={(v) => set('category', v)} placeholder="Select Category" error={err('category')} />
                  )}
                </Field>
              )}

              {c?.land && (
                <Field id="sp-landuse" label="Land Use" required error={err('landUse')}>
                  <Dropdown id="sp-landuse" icon={<FaMapMarkedAlt />} options={LAND_USE} value={f.landUse}
                    onChange={(v) => set('landUse', v)} placeholder="Select Land Use" error={err('landUse')} />
                </Field>
              )}
              {c?.office && (
                <Field id="sp-office" label="Office Type" required error={err('officeType')}>
                  <Dropdown id="sp-office" icon={<FaBriefcase />} options={OFFICE_TYPES} value={f.officeType}
                    onChange={(v) => set('officeType', v)} placeholder="Select Office Type" error={err('officeType')} />
                </Field>
              )}
            </div>

            {!c && (
              <div className="SellProperty-hint">
                <FaBuilding /> Select a property type to see the details you need to fill in.
              </div>
            )}

            {/* house / villa : plot size */}
            {c?.plot && (
              <Field id="sp-plot" label="Plot Size (Length × Breadth)" required error={err('plotArea')} className="SellProperty-block">
                <DimRow l={f.plotL} b={f.plotB} area={f.plotArea}
                  onL={(v) => setPlotDim('plotL', v)} onB={(v) => setPlotDim('plotB', v)} />
              </Field>
            )}

            {/* land : length x breadth -> area */}
            {c?.land && (
              <div className="SellProperty-grid">
                <Field id="sp-plotL" label="Length">
                  <InputBox id="sp-plotL" icon={<FaRulerCombined />} suffix="ft" inputMode="decimal" value={f.plotL}
                    onChange={(e) => setPlotDim('plotL', clean(e.target.value))} placeholder="e.g. 30" />
                </Field>
                <Field id="sp-plotB" label="Breadth">
                  <InputBox id="sp-plotB" icon={<FaRulerCombined />} suffix="ft" inputMode="decimal" value={f.plotB}
                    onChange={(e) => setPlotDim('plotB', clean(e.target.value))} placeholder="e.g. 50" />
                </Field>
                <Field id="sp-plotArea" label="Land Area" required error={err('plotArea')}>
                  <InputBox id="sp-plotArea" icon={<FaRulerCombined />} suffix="Sq. Ft." inputMode="decimal" value={f.plotArea}
                    onChange={num('plotArea')} error={err('plotArea')} placeholder="Auto-calculated" />
                </Field>
              </div>
            )}

            {/* built-up / super / carpet */}
            {c?.areas && (
              <div className="SellProperty-grid">{c.areas.map(areaField)}</div>
            )}

            {/* one row: Bedrooms, Bathrooms, Balcony - then length x breadth for each */}
            {c?.rooms && (
              <>
                <div className="SellProperty-grid">
                  <Field id="sp-beds" label="Bedrooms" required error={err('bedrooms')}>
                    <Dropdown id="sp-beds" icon={<FaBed />} options={COUNTS} value={f.bedrooms}
                      onChange={changeCount('bedrooms', 'bedDims')} placeholder="e.g. 3" error={err('bedrooms')} />
                  </Field>
                  <Field id="sp-baths" label="Bathrooms" required error={err('bathrooms')}>
                    <Dropdown id="sp-baths" icon={<FaBath />} options={COUNTS} value={f.bathrooms}
                      onChange={changeCount('bathrooms', 'bathDims')} placeholder="e.g. 2" error={err('bathrooms')} />
                  </Field>
                  {c.balcony && (
                    <Field id="sp-balcony" label="Balcony">
                      <Dropdown id="sp-balcony" icon={<FaDoorOpen />} options={BALCONY} value={f.balcony}
                        onChange={changeCount('balcony', 'balconyDims')} placeholder="No. of balconies" />
                    </Field>
                  )}
                </div>
                <RoomDims title="Bedroom" dims={f.bedDims} onChange={setRoom('bedDims')} />
                <RoomDims title="Bathroom" dims={f.bathDims} onChange={setRoom('bathDims')} />
                {c.balcony && <RoomDims title="Balcony" dims={f.balconyDims} onChange={setRoom('balconyDims')} />}
              </>
            )}

            {c?.facing && (
              <div className="SellProperty-grid">
                <Field id="sp-facing" label="Facing" required error={err('facing')}>
                  <Dropdown id="sp-facing" icon={<FaCompass />} options={FACING} value={f.facing}
                    onChange={(v) => set('facing', v)} placeholder="Select Facing" error={err('facing')} />
                </Field>
              </div>
            )}
          </Section>

          {isSell ? (
            <Section icon={<FaTag />} title="Price Details" subtitle="Enter your price, then choose the area to calculate price per sq. ft.">
              <div className="SellProperty-grid">
                <Field id="sp-price" label="Selling Price" required error={err('price') || err('priceBasis')} className="SellProperty-span2">
                  <div className={`SellProperty-pricebox ${err('price') || err('priceBasis') ? 'SellProperty-input--error' : ''}`}>
                    <span className="SellProperty-input-icon"><FaRupeeSign /></span>
                    <input id="sp-price" inputMode="decimal" value={f.price} onChange={num('price')}
                      placeholder="e.g. 85,00,000" />
                    {f.price && bases.length > 0 && (
                      <div className="SellProperty-pricebox-pick">
                        <Dropdown variant="inline" options={bases.map((b) => b.text)} value={basis?.text || ''}
                          onChange={(t) => set('priceBasis', bases.find((b) => b.text === t).k)}
                          placeholder="Choose area" error={err('priceBasis')} />
                      </div>
                    )}
                  </div>
                  {f.price && (
                    <span className="SellProperty-helper">
                      ₹ {inr(f.price)}
                      {bases.length === 0 && c && ' · Enter the area above to calculate price per sq. ft.'}
                    </span>
                  )}
                </Field>
                <Field id="sp-psf" label="Price per Sq. Feet">
                  <div className={`SellProperty-psf ${psf ? 'SellProperty-psf--on' : ''}`}>
                    <FaRupeeSign />
                    <span>{psf ? `${inr(psf)} / sq. ft.` : 'Auto-calculated'}</span>
                  </div>
                </Field>
              </div>
            </Section>
          ) : (
            <Section icon={<FaTag />} title="Rent Details" subtitle="Rent and availability">
              <div className="SellProperty-grid">
                <Field id="sp-rent" label="Monthly Rent" required error={err('rent')}>
                  <InputBox id="sp-rent" icon={<FaRupeeSign />} inputMode="decimal" value={f.rent} onChange={num('rent')}
                    error={err('rent')} placeholder="e.g. 26,000" />
                </Field>
                {!c?.noFurnish && (
                  <Field id="sp-furnishing" label="Furnishing Status" required error={err('furnishing')}>
                    <Dropdown id="sp-furnishing" icon={<FaCouch />} options={FURNISH} value={f.furnishing}
                      onChange={(v) => set('furnishing', v)} placeholder="Select Furnishing Status" error={err('furnishing')} />
                  </Field>
                )}
                <Field id="sp-avail" label="Availability" required error={err('availability')}>
                  <DatePicker id="sp-avail" value={f.availability} onChange={(v) => set('availability', v)}
                    placeholder="Select Availability" error={err('availability')} />
                </Field>
              </div>
            </Section>
          )}

          <Section icon={<FaThLarge />} title="Facilities & Amenities" subtitle="Select features available in your property">
            <div className="SellProperty-amenities">
              {(showAllAmenities ? AMENITIES : AMENITIES.slice(0, INITIAL_AMENITIES_COUNT)).map(({ k, i }) => (
                <label key={k} className={`SellProperty-amenity ${f.amenities.includes(k) ? 'SellProperty-amenity--on' : ''}`}>
                  <input type="checkbox" checked={f.amenities.includes(k)} onChange={() => toggleAmenity(k)} />
                  <span className="SellProperty-amenity-box">{f.amenities.includes(k) && <FaCheck />}</span>
                  <span className="SellProperty-amenity-icon">{i}</span>
                  <span>{k}</span>
                </label>
              ))}
            </div>
            {AMENITIES.length > INITIAL_AMENITIES_COUNT && (
              <div className="SellProperty-amenities-more">
                <button
                  type="button"
                  className="SellProperty-more-btn"
                  onClick={() => setShowAllAmenities((prev) => !prev)}
                  aria-expanded={showAllAmenities}
                >
                  <span>
                    {showAllAmenities
                      ? 'Show Less'
                      : `Show More (+${AMENITIES.length - INITIAL_AMENITIES_COUNT})`}
                  </span>
                  <FaChevronDown
                    className={`SellProperty-more-icon ${showAllAmenities ? 'is-open' : ''}`}
                  />
                </button>
              </div>
            )}
          </Section>

          <Section icon={<FaCloudUploadAlt />} title="Upload Property Images" subtitle="Add clear images of your property (Max 10 files, 5MB each)">
            <div
              className={`SellProperty-dropzone ${drag ? 'SellProperty-dropzone--drag' : ''} ${err('images') ? 'SellProperty-input--error' : ''}`}
              role="button" tabIndex={0}
              onClick={() => fileRef.current?.click()}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), fileRef.current?.click())}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
            >
              <FaCloudUploadAlt className="SellProperty-dropzone-icon" />
              <strong>Drag & drop images here or click to upload</strong>
              <small>Supports: JPG, PNG, JPEG (Max {MAX_IMAGES} images)</small>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg" multiple hidden
                onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
            </div>
            {(imgError || err('images')) && <span className="SellProperty-error" role="alert">{imgError || err('images')}</span>}
            {f.images.length > 0 && (
              <div className="SellProperty-previews">
                {f.images.map((img) => (
                  <div className="SellProperty-preview" key={img.id}>
                    <img src={img.url} alt={img.file.name} />
                    <button type="button" aria-label={`Remove ${img.file.name}`} onClick={() => removeImage(img.id)}><FaTimes /></button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          <Section icon={<FaMap />} title="Floor Plans & Nearby Places" subtitle="Upload floor plans and add nearby landmarks with distance">
            <div className="SellProperty-fp-nearby-grid">
              <div className="SellProperty-subcard">
                <h4 className="SellProperty-subcard-title"><FaMap /> Floor Plans</h4>
                <label className="SellProperty-label">Upload Floor Plans (Multiple)</label>
                <div
                  className={`SellProperty-dropzone ${fpDrag ? 'SellProperty-dropzone--drag' : ''}`}
                  role="button" tabIndex={0}
                  onClick={() => fpRef.current?.click()}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), fpRef.current?.click())}
                  onDragOver={(e) => { e.preventDefault(); setFpDrag(true); }}
                  onDragLeave={() => setFpDrag(false)}
                  onDrop={(e) => { e.preventDefault(); setFpDrag(false); addFloorPlans(e.dataTransfer.files); }}
                >
                  <FaCloudUploadAlt className="SellProperty-dropzone-icon" />
                  <strong>Drag &amp; drop floor plans here or <span>click to upload</span></strong>
                  <small>PNG, JPG, PDF (Max 10 MB each)</small>
                  <input ref={fpRef} type="file" accept="image/png,image/jpeg,application/pdf" multiple hidden
                    onChange={(e) => { addFloorPlans(e.target.files); e.target.value = ''; }} />
                </div>
                {fpError && <span className="SellProperty-error" role="alert">{fpError}</span>}
                {f.floorPlans.length > 0 && (
                  <div className="SellProperty-previews">
                    {f.floorPlans.map((fp) => (
                      <div className="SellProperty-preview" key={fp.id}>
                        {fp.isPdf ? (
                          <div className="SellProperty-pdf-preview">
                            <FaFilePdf />
                            <span>{fp.file.name}</span>
                          </div>
                        ) : (
                          <img src={fp.url} alt={fp.file.name} />
                        )}
                        <button type="button" aria-label={`Remove ${fp.file.name}`} onClick={() => removeFloorPlan(fp.id)}><FaTimes /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="SellProperty-subcard">
                <h4 className="SellProperty-subcard-title"><FaMapMarkerAlt /> Nearby Places</h4>
                <label className="SellProperty-label">Nearby Places</label>
                <div className="SellProperty-nearby-list">
                  {f.nearbyPlaces.map((place, idx) => (
                    <div className="SellProperty-nearby-row" key={idx}>
                      <input
                        type="text"
                        className="SellProperty-nearby-input"
                        placeholder="Place name"
                        value={place.name}
                        onChange={(e) => updateNearbyPlace(idx, 'name', e.target.value)}
                      />
                      <input
                        type="text"
                        className="SellProperty-nearby-dist"
                        placeholder="0 km"
                        value={place.distance}
                        onChange={(e) => updateNearbyPlace(idx, 'distance', e.target.value)}
                      />
                      <button
                        type="button"
                        className="SellProperty-nearby-del"
                        aria-label="Remove nearby place"
                        onClick={() => removeNearbyPlace(idx)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  className="SellProperty-add-nearby-btn"
                  onClick={addNearbyPlace}
                >
                  <FaPlus /> Add Nearby Place
                </button>
              </div>
            </div>

            <div className="SellProperty-subcard" style={{ marginTop: '14px' }}>
              <h4 className="SellProperty-subcard-title"><FaFilePdf /> Upload Brochure (PDF)</h4>
              <div
                className="SellProperty-dropzone"
                role="button"
                tabIndex={0}
                onClick={() => brochureRef.current?.click()}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), brochureRef.current?.click())}
              >
                <FaFilePdf className="SellProperty-dropzone-icon" />
                <strong>{f.brochurePdf ? f.brochurePdf.name : <>Click to upload <span>Property Brochure PDF</span></>}</strong>
                <small>PDF only (Max 10 MB) — available for Download Brochure on the property page</small>
                <input
                  ref={brochureRef}
                  type="file"
                  accept="application/pdf"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file && file.type === 'application/pdf') {
                      set('brochurePdf', { file, name: file.name });
                    }
                    e.target.value = '';
                  }}
                />
              </div>
              {f.brochurePdf && (
                <div className="SellProperty-previews">
                  <div className="SellProperty-preview" style={{ width: '200px' }}>
                    <div className="SellProperty-pdf-preview">
                      <FaFilePdf />
                      <span>{f.brochurePdf.name}</span>
                    </div>
                    <button type="button" aria-label="Remove brochure" onClick={() => set('brochurePdf', null)}>
                      <FaTimes />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: '14px' }}>
              <Field id="sp-youtube" label="YouTube Video Link (Optional)">
                <InputBox
                  id="sp-youtube"
                  icon={<FaYoutube />}
                  type="url"
                  value={f.youtubeUrl}
                  onChange={txt('youtubeUrl')}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </Field>
            </div>
          </Section>

          <Section icon={<FaUser />} title="Owner Information" subtitle="Your contact details">
            <div className="SellProperty-grid">
              <Field id="sp-name" label="Full Name" required error={err('name')}>
                <InputBox id="sp-name" icon={<FaUser />} value={f.name} onChange={txt('name')} error={err('name')}
                  placeholder="Enter your name" autoComplete="name" />
              </Field>
              <Field id="sp-mobile" label="Mobile Number" required error={err('mobile')}>
                <InputBox id="sp-mobile" icon={<FaPhoneAlt />} inputMode="numeric" maxLength={10} value={f.mobile}
                  onChange={(e) => set('mobile', e.target.value.replace(/\D/g, ''))} error={err('mobile')}
                  placeholder="Enter mobile number" autoComplete="tel" />
              </Field>
              <Field id="sp-email" label="Email Address" required error={err('email')}>
                <InputBox id="sp-email" icon={<FaEnvelope />} type="email" value={f.email} onChange={txt('email')}
                  error={err('email')} placeholder="Enter email address" autoComplete="email" />
              </Field>
            </div>
          </Section>

          <button type="submit" className="SellProperty-submit" disabled={busy}>
            <FaPaperPlane /> {busy ? 'Submitting...' : 'Submit Property Listing'}
          </button>
          <p className="SellProperty-secure"><FaLock /> Your information is safe with us</p>
        </form>
        )}

        <aside className="SellProperty-aside">
          <div className="SellProperty-hero">
            <img src={isSell ? sellImg : rentImg} alt={isSell ? 'Property for sale' : 'Property for rent'} />
          </div>
          <div className="SellProperty-why">
            <h3 className="SellProperty-why-title">Why List with Utkal Property?</h3>
            {WHY.map((w) => (
              <div className="SellProperty-why-item" key={w.t}>
                <span className="SellProperty-why-icon">{w.i}</span>
                <div><strong>{w.t}</strong><p>{w.d}</p></div>
              </div>
            ))}
          </div>
          <div className="SellProperty-cta">
            <h3>Let&apos;s Grow Together</h3>
            <p>List your property today and get the best deals!</p>
            <a href="#contact" className="SellProperty-cta-btn">Contact Us <FaArrowRight /></a>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default SellProperty;