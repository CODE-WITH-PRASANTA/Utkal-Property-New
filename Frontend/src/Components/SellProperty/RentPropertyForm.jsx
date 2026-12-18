import React, { useEffect, useRef, useState } from 'react';
import {
  FaHome,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaRupeeSign,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCloudUploadAlt,
  FaFilePdf,
  FaYoutube,
  FaPlus,
  FaTrash,
  FaPaperPlane,
  FaLock,
  FaCheckCircle,
  FaBuilding,
  FaRulerCombined,
  FaUsers,
  FaCheck,
  FaChevronDown,
  FaTint,
  FaBolt,
  FaSort,
  FaParking,
  FaSwimmingPool,
  FaDumbbell,
  FaShieldAlt,
  FaChild,
  FaTree,
  FaSnowflake,
  FaUtensils,
  FaDoorClosed,
  FaFire,
  FaWifi,
  FaPhoneSquareAlt,
  FaArchway,
  FaCar,
  FaFireExtinguisher,
} from 'react-icons/fa';
import { API_ENDPOINTS } from '../../config/api';

const RENT_PROPERTY_TYPES = [
  'Apartment / Flat',
  'Independent House',
  'Villa',
  'PG / Hostel',
  'Room',
  'Commercial Office',
  'Shop / Showroom',
  'Warehouse',
  'Land',
  'Other',
];

const BHK_OPTIONS = [
  'Studio / 1 RK',
  '1 BHK',
  '2 BHK',
  '2.5 BHK',
  '3 BHK',
  '3.5 BHK',
  '4 BHK',
  '4+ BHK',
];

const COUNT_OPTIONS = ['1', '2', '3', '4+'];
const BALCONY_OPTIONS = ['0', '1', '2', '3', '4+'];
const FURNISHING_OPTIONS = ['Unfurnished', 'Semi-Furnished', 'Fully Furnished'];
const FACING_OPTIONS = ['North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West'];
const MAINTENANCE_TYPES = ['Included in Rent', 'Extra', 'Not Applicable'];
const LEASE_DURATIONS = ['6 Months', '11 Months', '1 Year', '2 Years', '3+ Years', 'Flexible'];
const NOTICE_PERIODS = ['15 Days', '1 Month', '2 Months', '3 Months', 'None'];
const TENANT_TYPES = [
  'Family',
  'Bachelors',
  'Students',
  'Working Professionals',
  'Any Suitable Tenant',
];
const PET_POLICIES = ['Pets Allowed', 'Not Allowed', 'Discuss'];

const RENT_AMENITIES = [
  { k: '24/7 Water Supply', i: <FaTint /> },
  { k: 'Power Backup', i: <FaBolt /> },
  { k: 'Lift', i: <FaSort /> },
  { k: 'Reserved Parking', i: <FaParking /> },
  { k: 'Swimming Pool', i: <FaSwimmingPool /> },
  { k: 'Gymnasium', i: <FaDumbbell /> },
  { k: 'Security / CCTV', i: <FaShieldAlt /> },
  { k: 'Gated Community', i: <FaBuilding /> },
  { k: "Children's Play Area", i: <FaChild /> },
  { k: 'Garden', i: <FaTree /> },
  { k: 'Clubhouse', i: <FaCheckCircle /> },
  { k: 'Air Conditioning', i: <FaSnowflake /> },
  { k: 'Modular Kitchen', i: <FaUtensils /> },
  { k: 'Wardrobe', i: <FaDoorClosed /> },
  { k: 'Geyser', i: <FaFire /> },
  { k: 'Wi-Fi', i: <FaWifi /> },
  { k: 'Intercom', i: <FaPhoneSquareAlt /> },
  { k: 'Balcony', i: <FaArchway /> },
  { k: 'Visitor Parking', i: <FaCar /> },
  { k: 'Fire Safety', i: <FaFireExtinguisher /> },
];

const INITIAL_RENT_FORM = {
  title: '',
  location: '',
  propertyType: '',
  availableFrom: '',
  description: '',
  bhkConfig: '',
  bathrooms: '',
  balconies: '',
  totalFloors: '',
  propertyFloor: '',
  carpetArea: '',
  builtUpArea: '',
  furnishingStatus: '',
  facing: '',
  monthlyRent: '',
  securityDeposit: '',
  maintenanceCharges: '',
  maintenanceType: '',
  preferredLeaseDuration: '',
  noticePeriod: '',
  preferredTenantType: 'Any Suitable Tenant',
  petPolicy: 'Not Allowed',
  amenities: [],
  images: [],
  floorPlans: [],
  youtubeUrl: '',
  nearbyPlaces: [
    { name: '', distance: '' },
    { name: '', distance: '' },
  ],
  ownerName: '',
  mobile: '',
  email: '',
  ownerRole: 'Owner',
  confirmedAccuracy: false,
};

const RentDropdown = ({ id, icon, options, value, onChange, placeholder, error }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div className={`RentDd ${open ? 'is-open' : ''} ${error ? 'is-error' : ''}`} ref={wrapRef}>
      <button
        id={id}
        type="button"
        className={`RentDd-trigger ${value ? 'has-val' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        {icon && <span className="RentDd-icon">{icon}</span>}
        <span className="RentDd-val">{value || placeholder}</span>
        <FaChevronDown className="RentDd-chevron" />
      </button>

      {open && (
        <ul className="RentDd-menu" role="listbox">
          {options.map((opt) => {
            const active = value === opt;
            return (
              <li key={opt}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`RentDd-opt ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                >
                  <span>{opt}</span>
                  {active && <FaCheck className="RentDd-check" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const RentPropertyForm = () => {
  const [form, setForm] = useState(INITIAL_RENT_FORM);
  const [locationsList, setLocationsList] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedPincode, setSelectedPincode] = useState('');
  const [loadingLocations, setLoadingLocations] = useState(true);
  const [errors, setErrors] = useState({});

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
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const imgInputRef = useRef(null);
  const fpInputRef = useRef(null);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: '' } : prev));
  };

  const toggleAmenity = (amenity) => {
    setForm((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const handleImagesChange = (e) => {
    const files = Array.from(e.target.files || []).filter(
      (f) => f.type.startsWith('image/') && f.size <= 10 * 1024 * 1024
    );
    if (!files.length) return;
    setForm((prev) => ({
      ...prev,
      images: [
        ...prev.images,
        ...files.map((file) => ({ file, url: URL.createObjectURL(file), name: file.name })),
      ],
    }));
    setErrors((prev) => ({ ...prev, images: '' }));
    e.target.value = '';
  };

  const removeImage = (idx) => {
    setForm((prev) => {
      const target = prev.images[idx];
      if (target?.url) URL.revokeObjectURL(target.url);
      return { ...prev, images: prev.images.filter((_, i) => i !== idx) };
    });
  };

  const handleFloorPlansChange = (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.size <= 10 * 1024 * 1024);
    if (!files.length) return;
    setForm((prev) => ({
      ...prev,
      floorPlans: [
        ...prev.floorPlans,
        ...files.map((file) => ({
          file,
          name: file.name,
          isPdf: file.type === 'application/pdf',
          url: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
        })),
      ],
    }));
    e.target.value = '';
  };

  const removeFloorPlan = (idx) => {
    setForm((prev) => {
      const target = prev.floorPlans[idx];
      if (target?.url) URL.revokeObjectURL(target.url);
      return { ...prev, floorPlans: prev.floorPlans.filter((_, i) => i !== idx) };
    });
  };

  const updateNearby = (idx, key, value) => {
    setForm((prev) => ({
      ...prev,
      nearbyPlaces: prev.nearbyPlaces.map((item, i) =>
        i === idx ? { ...item, [key]: value } : item
      ),
    }));
  };

  const addNearby = () => {
    setForm((prev) => ({
      ...prev,
      nearbyPlaces: [...prev.nearbyPlaces, { name: '', distance: '' }],
    }));
  };

  const removeNearby = (idx) => {
    setForm((prev) => ({
      ...prev,
      nearbyPlaces:
        prev.nearbyPlaces.length > 1
          ? prev.nearbyPlaces.filter((_, i) => i !== idx)
          : [{ name: '', distance: '' }],
    }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Enter property title';
    if (!form.location.trim()) e.location = 'Enter property location';
    if (!form.propertyType) e.propertyType = 'Select property type';
    if (!form.availableFrom) e.availableFrom = 'Select available from date';
    if (!form.monthlyRent || Number(form.monthlyRent) <= 0) e.monthlyRent = 'Enter monthly rent';
    if (form.images.length === 0) e.images = 'Upload at least 1 property image';
    if (!form.ownerName.trim()) e.ownerName = 'Enter your full name';
    if (!form.mobile.trim()) e.mobile = 'Enter mobile number';
    if (!form.email.trim()) e.email = 'Enter email address';
    if (!form.confirmedAccuracy) e.confirmedAccuracy = 'Please confirm authorization & accuracy';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setSubmitError('');
    setSubmitted(false);

    if (!validate()) return;

    try {
      setBusy(true);
      const fd = new FormData();
      fd.append('title', form.title.trim());
      fd.append('location', form.location.trim());
      fd.append('propertyType', form.propertyType);
      fd.append('availableFrom', form.availableFrom);
      fd.append('description', form.description.trim());
      fd.append('bhkConfig', form.bhkConfig);
      fd.append('bathrooms', form.bathrooms);
      fd.append('balconies', form.balconies);
      fd.append('totalFloors', form.totalFloors.trim());
      fd.append('propertyFloor', form.propertyFloor.trim());
      fd.append('carpetArea', form.carpetArea.trim());
      fd.append('builtUpArea', form.builtUpArea.trim());
      fd.append('furnishingStatus', form.furnishingStatus);
      fd.append('facing', form.facing);
      fd.append('monthlyRent', form.monthlyRent);
      if (form.securityDeposit) fd.append('securityDeposit', form.securityDeposit);
      if (form.maintenanceCharges) fd.append('maintenanceCharges', form.maintenanceCharges);
      fd.append('maintenanceType', form.maintenanceType);
      fd.append('preferredLeaseDuration', form.preferredLeaseDuration);
      fd.append('noticePeriod', form.noticePeriod);
      fd.append('preferredTenantType', form.preferredTenantType);
      fd.append('petPolicy', form.petPolicy);
      fd.append('amenities', JSON.stringify(form.amenities));
      fd.append('youtubeUrl', form.youtubeUrl.trim());
      fd.append(
        'nearbyPlaces',
        JSON.stringify(
          form.nearbyPlaces.filter((n) => n.name.trim() || n.distance.trim())
        )
      );
      fd.append('ownerName', form.ownerName.trim());
      fd.append('mobile', form.mobile.trim());
      fd.append('email', form.email.trim());
      fd.append('ownerRole', form.ownerRole);
      fd.append('confirmedAccuracy', String(form.confirmedAccuracy));

      form.images.forEach((img) => {
        if (img.file) fd.append('images', img.file);
      });
      form.floorPlans.forEach((fp) => {
        if (fp.file) fd.append('floorPlans', fp.file);
      });

      const res = await fetch(API_ENDPOINTS.RENT_PROPERTIES, {
        method: 'POST',
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to submit rental property listing');
      }

      form.images.forEach((img) => img.url && URL.revokeObjectURL(img.url));
      form.floorPlans.forEach((fp) => fp.url && URL.revokeObjectURL(fp.url));
      setForm(INITIAL_RENT_FORM);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit rental property right now.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="SellProperty-card" onSubmit={handleSubmit} noValidate>
      {submitted && (
        <div className="SellProperty-success" role="status">
          <FaCheckCircle />
          <span>Your rental property listing has been submitted.</span>
        </div>
      )}
      {submitError && (
        <div className="RentForm-errorBanner" role="alert">
          {submitError}
        </div>
      )}

      {/* 1. Basic Information */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaHome /></span>
          <div>
            <h3 className="SellProperty-section-title">1. Basic Information</h3>
            <p className="SellProperty-section-sub">Tell us about the property.</p>
          </div>
        </div>

        <div className="SellProperty-grid SellProperty-grid--2">
          <div className={`SellProperty-field ${errors.title ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-title">
              Property Title <span className="SellProperty-req">*</span>
            </label>
            <div className={`SellProperty-input ${errors.title ? 'SellProperty-input--error' : ''}`}>
              <span className="SellProperty-input-icon"><FaHome /></span>
              <input
                id="rp-title"
                value={form.title}
                onChange={(e) => setField('title', e.target.value)}
                placeholder="e.g. 2 BHK Flat for Rent in Patia"
              />
            </div>
            {errors.title && <span className="SellProperty-error">{errors.title}</span>}
          </div>

          <div className={`SellProperty-field ${errors.location && !selectedState ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-state">
              State <span className="SellProperty-req">*</span>
            </label>
            <RentDropdown
              id="rp-state"
              icon={<FaMapMarkerAlt />}
              options={Array.from(new Set(locationsList.map((l) => l.state).filter(Boolean))).sort((a, b) => a.localeCompare(b))}
              value={selectedState}
              onChange={(nextState) => {
                setSelectedState(nextState);
                setSelectedCity('');
                setSelectedArea('');
                setSelectedPincode('');
                setField('location', '');
              }}
              placeholder={loadingLocations ? 'Loading states...' : 'Select State'}
              error={errors.location && !selectedState ? errors.location : ''}
            />
          </div>
        </div>

        <div className="SellProperty-grid SellProperty-grid--2">
          <div className={`SellProperty-field ${errors.location && !selectedCity ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-city">
              City <span className="SellProperty-req">*</span>
            </label>
            <RentDropdown
              id="rp-city"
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
                setField('location', '');
              }}
              placeholder={selectedState ? 'Select City' : 'Select State first'}
              error={errors.location && !selectedCity ? errors.location : ''}
            />
          </div>

          <div className={`SellProperty-field ${errors.location ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-location">
              Area / Locality <span className="SellProperty-req">*</span>
            </label>
            <RentDropdown
              id="rp-location"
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
                setField(
                  'location',
                  [nextArea, selectedCity, selectedState].filter(Boolean).join(', ') +
                    (pin ? ` - ${pin}` : '')
                );
              }}
              placeholder={selectedCity ? 'Select Area / Locality' : 'Select City first'}
              error={errors.location}
            />
            {errors.location && <span className="SellProperty-error">{errors.location}</span>}
          </div>
        </div>

        <div className="SellProperty-grid SellProperty-grid--2">
          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-pincode">
              Pincode
            </label>
            <div className="SellProperty-input">
              <span className="SellProperty-input-icon"><FaMapMarkerAlt /></span>
              <input
                id="rp-pincode"
                value={selectedPincode}
                readOnly
                placeholder="Auto-filled from Area / Locality"
              />
            </div>
          </div>
          <div />
        </div>

        <div className="SellProperty-grid SellProperty-grid--2">
          <div className={`SellProperty-field ${errors.propertyType ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-type">
              Property Type <span className="SellProperty-req">*</span>
            </label>
            <RentDropdown
              id="rp-type"
              icon={<FaBuilding />}
              options={RENT_PROPERTY_TYPES}
              value={form.propertyType}
              onChange={(val) => setField('propertyType', val)}
              placeholder="Select type"
              error={errors.propertyType}
            />
            {errors.propertyType && <span className="SellProperty-error">{errors.propertyType}</span>}
          </div>

          <div className={`SellProperty-field ${errors.availableFrom ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-available">
              Available From <span className="SellProperty-req">*</span>
            </label>
            <div className={`SellProperty-input ${errors.availableFrom ? 'SellProperty-input--error' : ''}`}>
              <span className="SellProperty-input-icon"><FaCalendarAlt /></span>
              <input
                id="rp-available"
                type="date"
                value={form.availableFrom}
                onChange={(e) => setField('availableFrom', e.target.value)}
              />
            </div>
            {errors.availableFrom && <span className="SellProperty-error">{errors.availableFrom}</span>}
          </div>
        </div>

        <div className="SellProperty-field">
          <label className="SellProperty-label" htmlFor="rp-desc">Description</label>
          <textarea
            id="rp-desc"
            className="SellProperty-textarea"
            rows={3}
            value={form.description}
            onChange={(e) => setField('description', e.target.value)}
            placeholder="Describe key highlights, ventilation, special features..."
          />
        </div>
      </section>

      {/* 2. Property Specifications */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaBuilding /></span>
          <div>
            <h3 className="SellProperty-section-title">2. Property Specifications</h3>
            <p className="SellProperty-section-sub">Size, layout, and furnishing details.</p>
          </div>
        </div>

        <div className="SellProperty-grid SellProperty-grid--2">
          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-bhk">BHK Configuration</label>
            <RentDropdown
              id="rp-bhk"
              options={BHK_OPTIONS}
              value={form.bhkConfig}
              onChange={(val) => setField('bhkConfig', val)}
              placeholder="Select BHK"
            />
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-bath">Bathrooms</label>
            <RentDropdown
              id="rp-bath"
              options={COUNT_OPTIONS}
              value={form.bathrooms}
              onChange={(val) => setField('bathrooms', val)}
              placeholder="Select"
            />
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-balcony">Balconies</label>
            <RentDropdown
              id="rp-balcony"
              options={BALCONY_OPTIONS}
              value={form.balconies}
              onChange={(val) => setField('balconies', val)}
              placeholder="Select"
            />
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-totalFloors">Total Floors</label>
            <div className="SellProperty-input">
              <input
                id="rp-totalFloors"
                value={form.totalFloors}
                onChange={(e) => setField('totalFloors', e.target.value)}
                placeholder="e.g. 5"
              />
            </div>
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-propFloor">Property Floor</label>
            <div className="SellProperty-input">
              <input
                id="rp-propFloor"
                value={form.propertyFloor}
                onChange={(e) => setField('propertyFloor', e.target.value)}
                placeholder="e.g. 2nd Floor"
              />
            </div>
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-carpet">Carpet Area (Sq. Ft.)</label>
            <div className="SellProperty-input">
              <span className="SellProperty-input-icon"><FaRulerCombined /></span>
              <input
                id="rp-carpet"
                inputMode="decimal"
                value={form.carpetArea}
                onChange={(e) => setField('carpetArea', e.target.value)}
                placeholder="e.g. 1200"
              />
            </div>
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-builtup">Built-up Area (Sq. Ft.)</label>
            <div className="SellProperty-input">
              <span className="SellProperty-input-icon"><FaRulerCombined /></span>
              <input
                id="rp-builtup"
                inputMode="decimal"
                value={form.builtUpArea}
                onChange={(e) => setField('builtUpArea', e.target.value)}
                placeholder="e.g. 1400"
              />
            </div>
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-furnishing">Furnishing Status</label>
            <RentDropdown
              id="rp-furnishing"
              options={FURNISHING_OPTIONS}
              value={form.furnishingStatus}
              onChange={(val) => setField('furnishingStatus', val)}
              placeholder="Select"
            />
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-facing">Facing</label>
            <RentDropdown
              id="rp-facing"
              options={FACING_OPTIONS}
              value={form.facing}
              onChange={(val) => setField('facing', val)}
              placeholder="Select Facing"
            />
          </div>
        </div>
      </section>

      {/* 3. Rental & Payment Details */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaRupeeSign /></span>
          <div>
            <h3 className="SellProperty-section-title">3. Rental &amp; Payment Details</h3>
            <p className="SellProperty-section-sub">Important information for prospective tenants.</p>
          </div>
        </div>

        <div className="SellProperty-field">
          <label className="SellProperty-label" htmlFor="rp-rent">
            Monthly Rent (₹) <span className="SellProperty-req">*</span>
          </label>
          <div className={`SellProperty-input ${errors.monthlyRent ? 'SellProperty-input--error' : ''}`}>
            <span className="SellProperty-input-icon"><FaRupeeSign /></span>
            <input
              id="rp-rent"
              inputMode="decimal"
              value={form.monthlyRent}
              onChange={(e) => setField('monthlyRent', e.target.value.replace(/[^\d]/g, ''))}
              placeholder="e.g. 12,000"
            />
          </div>
          {errors.monthlyRent && <span className="SellProperty-error">{errors.monthlyRent}</span>}
        </div>

        <div className="SellProperty-grid SellProperty-grid--2">
          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-deposit">Security Deposit (₹)</label>
            <div className="SellProperty-input">
              <span className="SellProperty-input-icon"><FaRupeeSign /></span>
              <input
                id="rp-deposit"
                inputMode="decimal"
                value={form.securityDeposit}
                onChange={(e) => setField('securityDeposit', e.target.value.replace(/[^\d]/g, ''))}
                placeholder="e.g. 24,000"
              />
            </div>
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-maintCharges">Maintenance Charges (₹)</label>
            <div className="SellProperty-input">
              <span className="SellProperty-input-icon"><FaRupeeSign /></span>
              <input
                id="rp-maintCharges"
                inputMode="decimal"
                value={form.maintenanceCharges}
                onChange={(e) => setField('maintenanceCharges', e.target.value.replace(/[^\d]/g, ''))}
                placeholder="e.g. 1,000"
              />
            </div>
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-maintType">Maintenance Type</label>
            <RentDropdown
              id="rp-maintType"
              options={MAINTENANCE_TYPES}
              value={form.maintenanceType}
              onChange={(val) => setField('maintenanceType', val)}
              placeholder="Select"
            />
          </div>

          <div className="SellProperty-field">
            <label className="SellProperty-label" htmlFor="rp-lease">Preferred Lease Duration</label>
            <RentDropdown
              id="rp-lease"
              options={LEASE_DURATIONS}
              value={form.preferredLeaseDuration}
              onChange={(val) => setField('preferredLeaseDuration', val)}
              placeholder="Select"
            />
          </div>
        </div>

        <div className="SellProperty-field">
          <label className="SellProperty-label" htmlFor="rp-notice">Notice Period</label>
          <RentDropdown
            id="rp-notice"
            options={NOTICE_PERIODS}
            value={form.noticePeriod}
            onChange={(val) => setField('noticePeriod', val)}
            placeholder="Select notice period"
          />
        </div>
      </section>

      {/* 4. Tenant Preferences */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaUsers /></span>
          <div>
            <h3 className="SellProperty-section-title">4. Tenant Preferences</h3>
            <p className="SellProperty-section-sub">Choose who can rent this property.</p>
          </div>
        </div>

        <div className="SellProperty-field">
          <span className="SellProperty-label">Preferred Tenant Type</span>
          <div className="RentForm-radioList">
            {TENANT_TYPES.map((type) => (
              <label
                key={type}
                className={`RentForm-radioItem ${form.preferredTenantType === type ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="preferredTenantType"
                  checked={form.preferredTenantType === type}
                  onChange={() => setField('preferredTenantType', type)}
                />
                <span className="RentForm-radioDot" />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="SellProperty-field">
          <span className="SellProperty-label">Pet Policy</span>
          <div className="RentForm-radioRow">
            {PET_POLICIES.map((policy) => (
              <label
                key={policy}
                className={`RentForm-radioItem ${form.petPolicy === policy ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="petPolicy"
                  checked={form.petPolicy === policy}
                  onChange={() => setField('petPolicy', policy)}
                />
                <span className="RentForm-radioDot" />
                <span>{policy}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Facilities & Amenities */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaCheckCircle /></span>
          <div>
            <h3 className="SellProperty-section-title">5. Facilities &amp; Amenities</h3>
            <p className="SellProperty-section-sub">Select all facilities available in your property.</p>
          </div>
        </div>

        <div className="SellProperty-amenities">
          {RENT_AMENITIES.map(({ k, i }) => {
            const active = form.amenities.includes(k);
            return (
              <label
                key={k}
                className={`SellProperty-amenity ${active ? 'SellProperty-amenity--on' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleAmenity(k)}
                />
                <span className="SellProperty-amenity-box">{active && <FaCheck />}</span>
                <span className="SellProperty-amenity-icon">{i}</span>
                <span>{k}</span>
              </label>
            );
          })}
        </div>
        <p className="RentForm-amenityCount">
          {form.amenities.length} {form.amenities.length === 1 ? 'amenity' : 'amenities'} selected
        </p>
      </section>

      {/* 6. Property Photos & Documents */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaCloudUploadAlt /></span>
          <div>
            <h3 className="SellProperty-section-title">6. Property Photos &amp; Documents</h3>
            <p className="SellProperty-section-sub">Allow multiple image uploads. JPG, PNG, WEBP. Maximum 10 MB per image.</p>
          </div>
        </div>

        <div className="SellProperty-field">
          <span className="SellProperty-label">
            Upload Property Images <span className="SellProperty-req">*</span>
          </span>
          <input
            ref={imgInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={handleImagesChange}
          />
          <div
            className="SellProperty-dropzone"
            role="button"
            tabIndex={0}
            onClick={() => imgInputRef.current?.click()}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), imgInputRef.current?.click())}
          >
            <FaCloudUploadAlt className="SellProperty-dropzone-icon" />
            <strong>Drag &amp; drop images or <span>click to upload</span></strong>
            <small>Exterior, Interior, Bedrooms, Kitchen, Bathroom, Balcony</small>
          </div>
          {errors.images && <span className="SellProperty-error">{errors.images}</span>}

          {form.images.length > 0 && (
            <div className="SellProperty-previews">
              {form.images.map((img, i) => (
                <div className="SellProperty-preview" key={img.url}>
                  <img src={img.url} alt={img.name} />
                  <button type="button" className="SellProperty-remove-img" onClick={() => removeImage(i)} title="Remove image">
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="SellProperty-field">
          <span className="SellProperty-label">Upload Floor Plan (Optional)</span>
          <input
            ref={fpInputRef}
            type="file"
            accept="image/*,application/pdf"
            multiple
            hidden
            onChange={handleFloorPlansChange}
          />
          <div
            className="SellProperty-dropzone"
            role="button"
            tabIndex={0}
            onClick={() => fpInputRef.current?.click()}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), fpInputRef.current?.click())}
          >
            <FaFilePdf className="SellProperty-dropzone-icon" />
            <strong>Click to upload <span>floor plan</span></strong>
            <small>PDF, JPG, PNG</small>
          </div>

          {form.floorPlans.length > 0 && (
            <div className="SellProperty-previews">
              {form.floorPlans.map((fp, i) => (
                <div className="SellProperty-preview" key={`${fp.name}-${i}`}>
                  {fp.isPdf ? (
                    <div className="SellProperty-pdf-preview">
                      <FaFilePdf />
                      <span>{fp.name}</span>
                    </div>
                  ) : (
                    <img src={fp.url} alt={fp.name} />
                  )}
                  <button type="button" className="SellProperty-remove-img" onClick={() => removeFloorPlan(i)} title="Remove floor plan">
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="SellProperty-field">
          <label className="SellProperty-label" htmlFor="rp-yt">Property Video / YouTube Link (Optional)</label>
          <div className="SellProperty-input">
            <span className="SellProperty-input-icon"><FaYoutube /></span>
            <input
              id="rp-yt"
              type="url"
              value={form.youtubeUrl}
              onChange={(e) => setField('youtubeUrl', e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
            />
          </div>
        </div>
      </section>

      {/* 7. Nearby Places */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaMapMarkerAlt /></span>
          <div>
            <h3 className="SellProperty-section-title">7. Nearby Places</h3>
            <p className="SellProperty-section-sub">Add important landmarks and their distance from the property.</p>
          </div>
        </div>

        <div className="RentForm-nearbyList">
          {form.nearbyPlaces.map((np, idx) => (
            <div className="RentForm-nearbyRow" key={idx}>
              <div className="SellProperty-input">
                <input
                  value={np.name}
                  onChange={(e) => updateNearby(idx, 'name', e.target.value)}
                  placeholder={idx === 0 ? 'e.g. School' : idx === 1 ? 'e.g. Hospital' : 'Landmark name'}
                />
              </div>
              <div className="SellProperty-input">
                <input
                  value={np.distance}
                  onChange={(e) => updateNearby(idx, 'distance', e.target.value)}
                  placeholder={idx === 0 ? 'Distance (e.g. 1 km)' : idx === 1 ? 'Distance (e.g. 2 km)' : 'Distance (e.g. 1.5 km)'}
                />
              </div>
              <button
                type="button"
                className="RentForm-nearbyDel"
                onClick={() => removeNearby(idx)}
                title="Remove place"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
        <button type="button" className="RentForm-addNearbyBtn" onClick={addNearby}>
          <FaPlus /> Add Nearby Place
        </button>
      </section>

      {/* 8. Owner Information */}
      <section className="SellProperty-section">
        <div className="SellProperty-section-head">
          <span className="SellProperty-section-icon"><FaUser /></span>
          <div>
            <h3 className="SellProperty-section-title">8. Owner Information</h3>
            <p className="SellProperty-section-sub">Your contact details for tenant enquiries.</p>
          </div>
        </div>

        <div className="SellProperty-grid SellProperty-grid--2">
          <div className={`SellProperty-field ${errors.ownerName ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-owner">
              Full Name <span className="SellProperty-req">*</span>
            </label>
            <div className={`SellProperty-input ${errors.ownerName ? 'SellProperty-input--error' : ''}`}>
              <span className="SellProperty-input-icon"><FaUser /></span>
              <input
                id="rp-owner"
                value={form.ownerName}
                onChange={(e) => setField('ownerName', e.target.value)}
                placeholder="Enter your name"
              />
            </div>
            {errors.ownerName && <span className="SellProperty-error">{errors.ownerName}</span>}
          </div>

          <div className={`SellProperty-field ${errors.mobile ? 'SellProperty-field--error' : ''}`}>
            <label className="SellProperty-label" htmlFor="rp-mobile">
              Mobile Number <span className="SellProperty-req">*</span>
            </label>
            <div className={`SellProperty-input ${errors.mobile ? 'SellProperty-input--error' : ''}`}>
              <span className="SellProperty-input-icon"><FaPhone /></span>
              <input
                id="rp-mobile"
                inputMode="tel"
                value={form.mobile}
                onChange={(e) => setField('mobile', e.target.value)}
                placeholder="Enter mobile number"
              />
            </div>
            {errors.mobile && <span className="SellProperty-error">{errors.mobile}</span>}
          </div>
        </div>

        <div className="SellProperty-field">
          <label className="SellProperty-label" htmlFor="rp-email">
            Email Address <span className="SellProperty-req">*</span>
          </label>
          <div className={`SellProperty-input ${errors.email ? 'SellProperty-input--error' : ''}`}>
            <span className="SellProperty-input-icon"><FaEnvelope /></span>
            <input
              id="rp-email"
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder="Enter email address"
            />
          </div>
          {errors.email && <span className="SellProperty-error">{errors.email}</span>}
        </div>

        <div className="SellProperty-field">
          <span className="SellProperty-label">Are you the property owner?</span>
          <div className="RentForm-radioRow">
            {['Owner', 'Agent / Broker'].map((role) => (
              <label
                key={role}
                className={`RentForm-radioItem ${form.ownerRole === role ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="ownerRole"
                  checked={form.ownerRole === role}
                  onChange={() => setField('ownerRole', role)}
                />
                <span className="RentForm-radioDot" />
                <span>{role}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="SellProperty-field">
          <label className="RentForm-confirmCheck">
            <input
              type="checkbox"
              checked={form.confirmedAccuracy}
              onChange={(e) => setField('confirmedAccuracy', e.target.checked)}
            />
            <span>I confirm that the information provided is accurate and I am authorized to list this property.</span>
          </label>
          {errors.confirmedAccuracy && <span className="SellProperty-error">{errors.confirmedAccuracy}</span>}
        </div>
      </section>

      <button type="submit" className="SellProperty-submit" disabled={busy}>
        <FaPaperPlane /> {busy ? 'Submitting...' : 'Submit Rental Property Listing'}
      </button>
      <p className="SellProperty-secure"><FaLock /> Your information is safe with us</p>
    </form>
  );
};

export default RentPropertyForm;
