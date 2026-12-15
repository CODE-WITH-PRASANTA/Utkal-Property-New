const Location = require("../model/Location");

let cachedStates = null;
const cachedCitiesByState = new Map();

// @desc    Fetch Indian states dynamically from public API (cached in memory)
// @route   GET /api/locations/states
exports.getStates = async (_req, res) => {
  try {
    if (Array.isArray(cachedStates) && cachedStates.length > 0) {
      return res.status(200).json({ success: true, data: cachedStates });
    }

    const response = await fetch("https://countriesnow.space/api/v0.1/countries/states", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ country: "India" }),
    });
    const json = await response.json();

    if (!response.ok || json.error || !Array.isArray(json?.data?.states)) {
      throw new Error(json?.msg || "Failed to fetch states from API");
    }

    const states = json.data.states
      .map((s) => (s && s.name ? String(s.name).trim() : ""))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));

    cachedStates = states;
    res.status(200).json({ success: true, data: states });
  } catch (error) {
    console.error("Get states API error:", error);
    res.status(502).json({
      success: false,
      message: error.message || "Failed to load states",
    });
  }
};

// @desc    Fetch cities for a selected Indian state dynamically from public API (cached in memory)
// @route   GET /api/locations/cities?state=...
exports.getCitiesByState = async (req, res) => {
  try {
    const state = (req.query.state || "").trim();
    if (!state) {
      return res.status(400).json({ success: false, message: "State query parameter is required" });
    }

    const cacheKey = state.toLowerCase();
    if (cachedCitiesByState.has(cacheKey)) {
      return res.status(200).json({ success: true, data: cachedCitiesByState.get(cacheKey) });
    }

    const response = await fetch("https://countriesnow.space/api/v0.1/countries/state/cities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ country: "India", state }),
    });
    const json = await response.json();

    if (!response.ok || json.error || !Array.isArray(json?.data)) {
      throw new Error(json?.msg || "Failed to fetch cities from API");
    }

    const cityMap = new Map();
    for (const raw of json.data) {
      const cleaned = raw
        ? String(raw)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim()
            .replace(/\s+District$/i, "")
            .replace(/\s+/g, " ")
            .trim()
        : "";
      if (!cleaned) continue;
      const key = cleaned.toLowerCase().replace(/rh/g, "r");
      if (!cityMap.has(key)) {
        cityMap.set(key, cleaned);
      }
    }

    const cities = Array.from(cityMap.values()).sort((a, b) => a.localeCompare(b));

    cachedCitiesByState.set(cacheKey, cities);
    res.status(200).json({ success: true, data: cities });
  } catch (error) {
    console.error("Get cities API error:", error);
    res.status(502).json({
      success: false,
      message: error.message || "Failed to load cities",
    });
  }
};

// @desc    Create a new location
// @route   POST /api/locations
exports.createLocation = async (req, res) => {
  try {
    const state = (req.body.state || "").trim();
    const city = (req.body.city || "").trim();
    const area = (req.body.area || "").trim();
    const pincode = (req.body.pincode || "").trim();
    const status = req.body.status === "Inactive" ? "Inactive" : "Active";

    if (!state) {
      return res.status(400).json({ success: false, message: "State is required" });
    }
    if (!city) {
      return res.status(400).json({ success: false, message: "City is required" });
    }
    if (!area) {
      return res.status(400).json({ success: false, message: "Area / Locality is required" });
    }
    if (!pincode) {
      return res.status(400).json({ success: false, message: "Pincode is required" });
    }

    const existing = await Location.findOne({
      state: { $regex: `^${state}$`, $options: "i" },
      city: { $regex: `^${city}$`, $options: "i" },
      area: { $regex: `^${area}$`, $options: "i" },
      pincode,
    });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "This area/locality & pincode already exists in the selected city",
      });
    }

    const location = await Location.create({
      state,
      city,
      area,
      pincode,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Location added successfully",
      data: location,
    });
  } catch (error) {
    console.error("Create location error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to add location",
    });
  }
};

// @desc    Get all locations
// @route   GET /api/locations
exports.getLocations = async (req, res) => {
  try {
    const { status, state, city, search } = req.query;
    const filter = {};
    if (status && ["Active", "Inactive"].includes(status)) filter.status = status;
    if (state) filter.state = { $regex: state, $options: "i" };
    if (city) filter.city = { $regex: city, $options: "i" };
    if (search) {
      filter.$or = [
        { state: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
        { area: { $regex: search, $options: "i" } },
        { pincode: { $regex: search, $options: "i" } },
      ];
    }

    const locations = await Location.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: locations.length,
      data: locations,
    });
  } catch (error) {
    console.error("Get locations error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch locations",
    });
  }
};

// @desc    Update location
// @route   PUT /api/locations/:id
exports.updateLocation = async (req, res) => {
  try {
    const updates = {};
    if (req.body.state !== undefined) updates.state = String(req.body.state).trim();
    if (req.body.city !== undefined) updates.city = String(req.body.city).trim();
    if (req.body.area !== undefined) updates.area = String(req.body.area).trim();
    if (req.body.pincode !== undefined) updates.pincode = String(req.body.pincode).trim();
    if (req.body.status && ["Active", "Inactive"].includes(req.body.status)) {
      updates.status = req.body.status;
    }

    const updated = await Location.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Location not found" });
    }

    res.status(200).json({
      success: true,
      message: "Location updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("Update location error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update location",
    });
  }
};

// @desc    Toggle location status (Active <-> Inactive)
// @route   PATCH /api/locations/:id/status
exports.toggleLocationStatus = async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    if (!location) {
      return res.status(404).json({ success: false, message: "Location not found" });
    }

    location.status =
      req.body?.status && ["Active", "Inactive"].includes(req.body.status)
        ? req.body.status
        : location.status === "Active"
          ? "Inactive"
          : "Active";

    await location.save();

    res.status(200).json({
      success: true,
      message: `Location marked as ${location.status}`,
      data: location,
    });
  } catch (error) {
    console.error("Toggle location status error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to toggle location status",
    });
  }
};

// @desc    Delete location
// @route   DELETE /api/locations/:id
exports.deleteLocation = async (req, res) => {
  try {
    const deleted = await Location.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Location not found" });
    }

    res.status(200).json({
      success: true,
      message: "Location deleted successfully",
    });
  } catch (error) {
    console.error("Delete location error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete location",
    });
  }
};
