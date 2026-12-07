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
  FaMap, FaTrash, FaPlus, FaFilePdf,
} from 'react-icons/fa';
import './SellProperty.css';
import { API_ENDPOINTS } from '../../config/api';
import sellImg from '../../assets/sell-1.jpg';
import rentImg from '../../assets/rent-1.jpg'; // add this image, or point it to sell-1.png

/* ---------- static data ---------- */
const TYPES = ['Apartment', 'Independent House', 'Villa', 'Plot / Land', 'Shop', 'Office Space', 'Warehouse'];
const CATEGORIES = ['Residential', 'Commercial', 'Industrial', 'Agricultural'];
const BEDS = ['1', '2', '3', '4', '5', '5+'];
const BATHS = ['1', '2', '3', '4', '4+'];
const FACING = ['North', 'South', 'East', 'West', 'North-East', 'North-West', 'South-East', 'South-West'];
const FURNISH = ['Unfurnished', 'Semi-furnished', 'Fully furnished'];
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
  title: '', location: '', description: '', type: '', category: 'Residential', area: '',
  bedrooms: '', bathrooms: '', facing: '', furnishing: '', price: '', rent: '', psf: '',
  rera: '', availability: '', amenities: [], images: [], floorPlans: [],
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
  const req = (k, m) => { if (!String(f[k]).trim()) e[k] = m; };
  req('title', 'Enter a property title');
  req('location', 'Enter the location');
  req('type', 'Select a property type');
  req('category', 'Select a category');
  req('area', 'Enter the built-up area');
  req('bedrooms', 'Select bedrooms');
  req('bathrooms', 'Select bathrooms');
  if (mode === 'sell') {
    req('facing', 'Select facing');
    req('price', 'Enter the selling price');
    req('psf', 'Enter the price per sq. ft.');
  } else {
    req('furnishing', 'Select furnishing status');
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

/* ---------- premium dropdown ---------- */
const Dropdown = ({ id, options, value, onChange, placeholder, icon, error }) => {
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
    <div className="SellProperty-dropdown" ref={ref}>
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
  const [imgError, setImgError] = useState('');
  const [fpError, setFpError] = useState('');
  const [drag, setDrag] = useState(false);
  const [fpDrag, setFpDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const fileRef = useRef(null);
  const fpRef = useRef(null);
  const formRef = useRef(null);

  const f = forms[mode];
  const isSell = mode === 'sell';
  const set = (k, v) => {
    setForms((p) => ({ ...p, [mode]: { ...p[mode], [k]: v } }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    setDone(false);
  };
  const num = (k) => (e) => set(k, e.target.value.replace(/[^0-9.]/g, ''));
  const txt = (k) => (e) => set(k, e.target.value);
  const err = (k) => errors[k];

  const switchMode = (m) => {
    setMode(m); setErrors({}); setImgError(''); setDone(false);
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
      fd.append('area', f.area);
      fd.append('bedrooms', f.bedrooms);
      fd.append('bathrooms', f.bathrooms);
      fd.append('facing', f.facing);
      fd.append('furnishing', f.furnishing);
      fd.append('price', f.price);
      fd.append('rent', f.rent);
      fd.append('psf', f.psf);
      fd.append('rera', f.rera);
      fd.append('availability', f.availability);
      fd.append('amenities', JSON.stringify(f.amenities || []));
      fd.append('nearbyPlaces', JSON.stringify(f.nearbyPlaces || []));
      fd.append('ownerName', f.name);
      fd.append('phone', f.mobile);
      fd.append('email', f.email);
      f.images.forEach((x) => {
        if (x.file) fd.append('images', x.file);
      });
      f.floorPlans.forEach((x) => {
        if (x.file) fd.append('floorPlans', x.file);
      });

      if (onSubmit) {
        await onSubmit({ listingType: mode, ...f, images: f.images.map((x) => x.file) });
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

  return (
    <div className="SellProperty">
      <div className="SellProperty-tabs" role="tablist" aria-label="Listing type">
        <button type="button" role="tab" aria-selected={isSell}
          className={`SellProperty-tab ${isSell ? 'SellProperty-tab--active' : ''}`} onClick={() => switchMode('sell')}>
          <FaHome /> Sell Property
        </button>
        <button type="button" role="tab" aria-selected={!isSell}
          className={`SellProperty-tab ${!isSell ? 'SellProperty-tab--active' : ''}`} onClick={() => switchMode('rent')}>
          <FaKey /> Rent Property
        </button>
      </div>

      <div className="SellProperty-layout">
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
              <Field id="sp-location" label="Location" required error={err('location')}>
                <InputBox id="sp-location" icon={<FaMapMarkerAlt />} value={f.location} onChange={txt('location')}
                  error={err('location')} placeholder="e.g. Patia, Bhubaneswar" />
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
                <Dropdown id="sp-type" icon={<FaHome />} options={TYPES} value={f.type} onChange={(v) => set('type', v)}
                  placeholder="Select Property Type" error={err('type')} />
              </Field>
              <Field id="sp-category" label="Category" required error={err('category')}>
                <Dropdown id="sp-category" icon={<FaLayerGroup />} options={CATEGORIES} value={f.category}
                  onChange={(v) => set('category', v)} placeholder="Select Category" error={err('category')} />
              </Field>
              {isSell ? (
                <Field id="sp-area" label="Built-up Area" required error={err('area')}>
                  <InputBox id="sp-area" icon={<FaRulerCombined />} suffix="Sq. Ft." inputMode="decimal" value={f.area}
                    onChange={num('area')} error={err('area')} placeholder="e.g. 1200" />
                </Field>
              ) : (
                <Field id="sp-furnishing" label="Furnishing Status" required error={err('furnishing')}>
                  <Dropdown id="sp-furnishing" icon={<FaCouch />} options={FURNISH} value={f.furnishing}
                    onChange={(v) => set('furnishing', v)} placeholder="Select Furnishing Status" error={err('furnishing')} />
                </Field>
              )}
              {!isSell && (
                <Field id="sp-area" label="Built-up Area" required error={err('area')}>
                  <InputBox id="sp-area" icon={<FaRulerCombined />} suffix="Sq. Ft." inputMode="decimal" value={f.area}
                    onChange={num('area')} error={err('area')} placeholder="e.g. 1200" />
                </Field>
              )}
              <Field id="sp-beds" label="Bedrooms" required error={err('bedrooms')}>
                <Dropdown id="sp-beds" icon={<FaBed />} options={BEDS} value={f.bedrooms} onChange={(v) => set('bedrooms', v)}
                  placeholder="e.g. 3" error={err('bedrooms')} />
              </Field>
              <Field id="sp-baths" label="Bathrooms" required error={err('bathrooms')}>
                <Dropdown id="sp-baths" icon={<FaBath />} options={BATHS} value={f.bathrooms} onChange={(v) => set('bathrooms', v)}
                  placeholder="e.g. 2" error={err('bathrooms')} />
              </Field>
              {isSell && (
                <Field id="sp-facing" label="Facing" required error={err('facing')}>
                  <Dropdown id="sp-facing" icon={<FaCompass />} options={FACING} value={f.facing}
                    onChange={(v) => set('facing', v)} placeholder="Select Facing" error={err('facing')} />
                </Field>
              )}
            </div>
            {!isSell && (
              <div className="SellProperty-grid">
                <Field id="sp-price" label="Property Price">
                  <InputBox id="sp-price" icon={<FaRupeeSign />} inputMode="decimal" value={f.price} onChange={num('price')}
                    placeholder="e.g. 85,00,000" />
                </Field>
                <Field id="sp-rent" label="Monthly Rent (if for rent)" required error={err('rent')}>
                  <InputBox id="sp-rent" icon={<FaRupeeSign />} inputMode="decimal" value={f.rent} onChange={num('rent')}
                    error={err('rent')} placeholder="e.g. 26,000" />
                </Field>
                <Field id="sp-psf" label="Price per Sq. Feet (Optional)">
                  <InputBox id="sp-psf" icon={<FaRupeeSign />} inputMode="decimal" value={f.psf} onChange={num('psf')}
                    placeholder="e.g. 5,500" />
                </Field>
                <Field id="sp-rera" label="RERA Number (Optional)">
                  <InputBox id="sp-rera" icon={<FaFileContract />} value={f.rera} onChange={txt('rera')}
                    placeholder="e.g. CD/2024/000123" />
                </Field>
                <Field id="sp-avail" label="Availability" required error={err('availability')}>
                  <DatePicker id="sp-avail" value={f.availability} onChange={(v) => set('availability', v)}
                    placeholder="Select Availability" error={err('availability')} />
                </Field>
              </div>
            )}
          </Section>

          {isSell && (
            <Section icon={<FaTag />} title="Price Details">
              <div className="SellProperty-grid">
                <Field id="sp-price" label="Selling Price" required error={err('price')}>
                  <InputBox id="sp-price" icon={<FaRupeeSign />} inputMode="decimal" value={f.price} onChange={num('price')}
                    error={err('price')} placeholder="e.g. 85,00,000" />
                </Field>
                <Field id="sp-psf" label="Price per Sq. Feet" required error={err('psf')}>
                  <InputBox id="sp-psf" icon={<FaRupeeSign />} inputMode="decimal" value={f.psf} onChange={num('psf')}
                    error={err('psf')} placeholder="e.g. 7,000" />
                </Field>
                <Field id="sp-rera" label="RERA Number (Optional)">
                  <InputBox id="sp-rera" icon={<FaFileContract />} value={f.rera} onChange={txt('rera')}
                    placeholder="e.g. CD/2024/000123" />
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

          <Section icon={<FaCloudUploadAlt />} title="Upload Property Images" subtitle="Add clear images of your home (Max 10 files, 5MB each)">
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