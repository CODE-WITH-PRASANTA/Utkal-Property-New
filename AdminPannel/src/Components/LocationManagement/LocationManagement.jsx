import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FiMapPin,
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiChevronDown,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";
import { API_ENDPOINTS } from "../../config/api";
import "./LocationManagement.css";

const LocationDropdown = ({ options, value, onChange, placeholder, disabled = false }) => {
  const [open, setOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const wrapRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setFilterText("");
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setFilterText("");
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const filteredOptions = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, filterText]);

  return (
    <div className={`Loc-dd ${open ? "is-open" : ""} ${disabled ? "is-disabled" : ""}`} ref={wrapRef}>
      <button
        type="button"
        className={`Loc-ddTrigger ${value ? "has-val" : ""}`}
        onClick={() => !disabled && setOpen((o) => !o)}
        disabled={disabled}
        aria-expanded={open}
      >
        <span>{value || placeholder}</span>
        <FiChevronDown className="Loc-ddChevron" />
      </button>

      {open && !disabled && (
        <div className="Loc-ddMenu" role="listbox">
          <div className="Loc-ddSearch">
            <FiSearch size={14} />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Search..."
              autoFocus
            />
          </div>
          <ul className="Loc-ddList">
            {filteredOptions.length === 0 ? (
              <li className="Loc-ddEmpty">No matches found</li>
            ) : (
              filteredOptions.map((opt) => {
                const active = value === opt;
                return (
                  <li key={opt}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={`Loc-ddOpt ${active ? "is-active" : ""}`}
                      onClick={() => {
                        onChange(opt);
                        setOpen(false);
                        setFilterText("");
                      }}
                    >
                      <span>{opt}</span>
                      {active && <FiCheck size={14} />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

const LocationManagement = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [stateOptions, setStateOptions] = useState([]);
  const [loadingStates, setLoadingStates] = useState(true);
  const [cityOptions, setCityOptions] = useState([]);
  const [loadingCities, setLoadingCities] = useState(false);

  const [stateVal, setStateVal] = useState("");
  const [cityVal, setCityVal] = useState("");
  const [areaVal, setAreaVal] = useState("");
  const [pincodeVal, setPincodeVal] = useState("");
  const [statusVal, setStatusVal] = useState("Active");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    const fetchStates = async () => {
      try {
        setLoadingStates(true);
        let list = [];
        try {
          const res = await fetch(`${API_ENDPOINTS.LOCATIONS}/states`);
          if (res.ok) {
            const json = await res.json();
            if (json.success && Array.isArray(json.data)) list = json.data;
          }
        } catch {
          // fallback to direct public API below
        }

        if (list.length === 0) {
          const pubRes = await fetch("https://countriesnow.space/api/v0.1/countries/states", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ country: "India" }),
          });
          const pubJson = await pubRes.json();
          if (!pubJson.error && Array.isArray(pubJson?.data?.states)) {
            list = pubJson.data.states
              .map((s) => (s?.name ? String(s.name).trim() : ""))
              .filter(Boolean)
              .sort((a, b) => a.localeCompare(b));
          }
        }

        if (active) setStateOptions(list);
      } catch (err) {
        console.error("Failed to fetch states:", err);
      } finally {
        if (active) setLoadingStates(false);
      }
    };
    fetchStates();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!stateVal) {
      setCityOptions([]);
      return;
    }
    let active = true;
    const fetchCities = async () => {
      try {
        setLoadingCities(true);
        let list = [];
        try {
          const res = await fetch(
            `${API_ENDPOINTS.LOCATIONS}/cities?state=${encodeURIComponent(stateVal)}`
          );
          if (res.ok) {
            const json = await res.json();
            if (json.success && Array.isArray(json.data)) list = json.data;
          }
        } catch {
          // fallback to direct public API below
        }

        if (list.length === 0) {
          const pubRes = await fetch("https://countriesnow.space/api/v0.1/countries/state/cities", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ country: "India", state: stateVal }),
          });
          const pubJson = await pubRes.json();
          if (!pubJson.error && Array.isArray(pubJson?.data)) {
            const cityMap = new Map();
            pubJson.data.forEach((raw) => {
              const cleaned = raw
                ? String(raw)
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .trim()
                    .replace(/\s+District$/i, "")
                    .replace(/\s+/g, " ")
                    .trim()
                : "";
              if (!cleaned) return;
              const key = cleaned.toLowerCase().replace(/rh/g, "r");
              if (!cityMap.has(key)) {
                cityMap.set(key, cleaned);
              }
            });
            list = Array.from(cityMap.values()).sort((a, b) => a.localeCompare(b));
          }
        }

        if (active) setCityOptions(list);
      } catch (err) {
        console.error("Failed to fetch cities:", err);
        if (active) setCityOptions([]);
      } finally {
        if (active) setLoadingCities(false);
      }
    };
    fetchCities();
    return () => {
      active = false;
    };
  }, [stateVal]);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_ENDPOINTS.LOCATIONS);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setLocations(json.data);
      } else {
        setLocations([]);
      }
    } catch (err) {
      console.error("Failed to fetch locations:", err);
      setError("Failed to load locations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setStateVal("");
    setCityVal("");
    setAreaVal("");
    setPincodeVal("");
    setStatusVal("Active");
  };

  const handleStateChange = (nextState) => {
    setStateVal(nextState);
    setCityVal("");
  };

  const handleEdit = (loc) => {
    setError("");
    setSuccess("");
    setEditingId(loc._id);
    setStateVal(loc.state || "");
    setCityVal(loc.city || "");
    setAreaVal(loc.area || "");
    setPincodeVal(loc.pincode || "");
    setStatusVal(loc.status || "Active");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setError("");
    setSuccess("");

    if (!stateVal) return setError("Please select a State.");
    if (!cityVal) return setError("Please select a City.");
    if (!areaVal.trim()) return setError("Please enter Area / Locality.");
    if (!/^\d{6}$/.test(pincodeVal.trim())) {
      return setError("Please enter a valid 6-digit Pincode.");
    }

    try {
      setSaving(true);
      const payload = {
        state: stateVal,
        city: cityVal,
        area: areaVal.trim(),
        pincode: pincodeVal.trim(),
        status: statusVal,
      };

      const url = editingId
        ? `${API_ENDPOINTS.LOCATIONS}/${editingId}`
        : API_ENDPOINTS.LOCATIONS;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to save location");
      }

      setSuccess(editingId ? "Location updated successfully." : "Location added successfully.");
      resetForm();
      fetchLocations();
    } catch (err) {
      setError(err.message || "Error saving location.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (loc) => {
    try {
      const res = await fetch(`${API_ENDPOINTS.LOCATIONS}/${loc._id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: loc.status === "Active" ? "Inactive" : "Active",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to update status");
      }
      setLocations((prev) =>
        prev.map((item) => (item._id === loc._id ? json.data : item))
      );
    } catch (err) {
      setError(err.message || "Failed to toggle status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this location?")) return;
    try {
      const res = await fetch(`${API_ENDPOINTS.LOCATIONS}/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to delete location");
      }
      setLocations((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setError(err.message || "Error deleting location.");
    }
  };

  const filteredLocations = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter(
      (l) =>
        (l.state || "").toLowerCase().includes(q) ||
        (l.city || "").toLowerCase().includes(q) ||
        (l.area || "").toLowerCase().includes(q) ||
        (l.pincode || "").toLowerCase().includes(q)
    );
  }, [locations, search]);

  return (
    <div className="Loc-page">
      <div className="Loc-header">
        <div>
          <h2>Add Location</h2>
          <p>Manage service States, Cities, Areas / Localities, and Pincodes.</p>
        </div>
        <span className="Loc-countBadge">
          <FiMapPin /> {locations.length} {locations.length === 1 ? "Location" : "Locations"}
        </span>
      </div>

      <div className="Loc-split">
        {/* LEFT: Add / Edit Form */}
        <form className="Loc-card" onSubmit={handleSubmit}>
          <div className="Loc-cardHead">
            <h3>{editingId ? "Edit Location" : "Add New Location"}</h3>
            {editingId && (
              <button type="button" className="Loc-cancelBtn" onClick={resetForm}>
                <FiX /> Cancel
              </button>
            )}
          </div>

          <div className="Loc-field">
            <label>State *</label>
            <LocationDropdown
              options={stateOptions}
              value={stateVal}
              onChange={handleStateChange}
              placeholder={loadingStates ? "Loading states..." : "Select State"}
              disabled={loadingStates}
            />
          </div>

          <div className="Loc-field">
            <label>City *</label>
            <LocationDropdown
              options={cityOptions}
              value={cityVal}
              onChange={setCityVal}
              placeholder={
                !stateVal
                  ? "Select State first"
                  : loadingCities
                    ? "Loading cities..."
                    : "Select City"
              }
              disabled={!stateVal || loadingCities}
            />
          </div>

          <div className="Loc-field">
            <label htmlFor="loc-area">Area / Locality *</label>
            <input
              id="loc-area"
              type="text"
              value={areaVal}
              onChange={(e) => setAreaVal(e.target.value)}
              placeholder="e.g. Patia, Jayadev Vihar"
            />
          </div>

          <div className="Loc-field">
            <label htmlFor="loc-pincode">Pincode *</label>
            <input
              id="loc-pincode"
              type="text"
              maxLength={6}
              inputMode="numeric"
              value={pincodeVal}
              onChange={(e) => setPincodeVal(e.target.value.replace(/[^\d]/g, ""))}
              placeholder="e.g. 751024"
            />
          </div>

          {error && <div className="Loc-alert is-error">{error}</div>}
          {success && (
            <div className="Loc-alert is-success">
              <FiCheckCircle /> {success}
            </div>
          )}

          <button type="submit" className="Loc-submitBtn" disabled={saving}>
            {saving ? "Saving..." : editingId ? "Update Location" : "Save Location"}
          </button>
        </form>

        {/* RIGHT: Locations Table */}
        <div className="Loc-card">
          <div className="Loc-tableHead">
            <h3>Saved Locations</h3>
            <div className="Loc-searchBox">
              <FiSearch />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search state, city, area, pincode..."
              />
            </div>
          </div>

          {loading ? (
            <div className="Loc-empty">Loading locations...</div>
          ) : filteredLocations.length === 0 ? (
            <div className="Loc-empty">No locations found. Add your first location on the left.</div>
          ) : (
            <div className="Loc-tableWrap">
              <table className="Loc-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>State</th>
                    <th>City</th>
                    <th>Area / Locality</th>
                    <th>Pincode</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLocations.map((loc, idx) => (
                    <tr key={loc._id} className={editingId === loc._id ? "is-editing" : ""}>
                      <td>{idx + 1}</td>
                      <td>{loc.state}</td>
                      <td><strong>{loc.city}</strong></td>
                      <td>{loc.area}</td>
                      <td><span className="Loc-pinBadge">{loc.pincode}</span></td>
                      <td>
                        <button
                          type="button"
                          className={`Loc-statusToggle ${loc.status === "Active" ? "is-on" : ""}`}
                          onClick={() => handleToggleStatus(loc)}
                          title="Click to toggle status"
                        >
                          <span className="Loc-statusTrack">
                            <span className="Loc-statusThumb" />
                          </span>
                          <span className="Loc-statusText">{loc.status}</span>
                        </button>
                      </td>
                      <td>
                        <div className="Loc-rowActions">
                          <button
                            type="button"
                            className="Loc-editBtn"
                            onClick={() => handleEdit(loc)}
                            title="Edit location"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            type="button"
                            className="Loc-delBtn"
                            onClick={() => handleDelete(loc._id)}
                            title="Delete location"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocationManagement;
