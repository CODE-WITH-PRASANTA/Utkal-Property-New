const fs = require("fs");
const path = require("path");
const RentProperty = require("../model/RentProperty");
const Property = require("../model/Property");

const slugify = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const parseJSON = (val, fallback) => {
  if (Array.isArray(val)) return val;
  if (!val) return fallback;
  try {
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return typeof val === "string" ? [val] : fallback;
  }
};

const parseNum = (val) => {
  if (val === undefined || val === null || val === "") return 0;
  const n = Number(String(val).replace(/,/g, "").trim());
  return isNaN(n) ? 0 : n;
};

const deleteFile = (url) => {
  if (!url || typeof url !== "string") return;
  try {
    const filePath = path.join(__dirname, "..", url.replace(/^\//, ""));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch (err) {
    console.error("Failed to delete rent property file:", url, err.message);
  }
};

const syncPublishedRentToProperty = async (rentDoc) => {
  if (!rentDoc) return;
  if (rentDoc.publishStatus !== "Published") {
    await Property.deleteOne({ rentPropertyId: rentDoc._id });
    return;
  }

  let existingProp = await Property.findOne({ rentPropertyId: rentDoc._id });
  let slug = existingProp?.slug;
  if (!slug) {
    slug = slugify(rentDoc.title) || `rent-${rentDoc._id.toString().slice(-6)}`;
    const conflict = await Property.findOne({ slug });
    if (conflict) {
      slug = `${slug}-${rentDoc._id.toString().slice(-4)}`;
    }
  }

  const payload = {
    rentPropertyId: rentDoc._id,
    title: rentDoc.title || "Untitled Rental Property",
    slug,
    location: rentDoc.location || "",
    description: rentDoc.description || "",
    category: "Residential",
    propertyType: rentDoc.propertyType || "Apartment / Flat",
    listingType: "rent",
    status: "Active",
    isDraft: false,
    rental: rentDoc.monthlyRent || 0,
    price: rentDoc.monthlyRent || 0,
    maintenance: rentDoc.maintenanceCharges || 0,
    superArea: rentDoc.builtUpArea || rentDoc.carpetArea || "",
    builtArea: rentDoc.builtUpArea || "",
    carpetArea: rentDoc.carpetArea || "",
    balcony: rentDoc.balconies || "",
    floors: rentDoc.totalFloors || "",
    bedrooms: rentDoc.bhkConfig || "",
    bathrooms: rentDoc.bathrooms || "",
    furnishing: rentDoc.furnishingStatus || "",
    facing: rentDoc.facing || "",
    possession: rentDoc.availableFrom ? new Date(rentDoc.availableFrom) : undefined,
    amenities: Array.isArray(rentDoc.amenities) ? rentDoc.amenities : [],
    images: Array.isArray(rentDoc.images) ? rentDoc.images : [],
    floorPlans: Array.isArray(rentDoc.floorPlans) ? rentDoc.floorPlans : [],
    youtubeUrl: rentDoc.youtubeUrl || "",
    nearbyPlaces: Array.isArray(rentDoc.nearbyPlaces) ? rentDoc.nearbyPlaces : [],
    ownerName: rentDoc.ownerName || "",
    phone: rentDoc.mobile || "",
    email: rentDoc.email || "",
  };

  if (existingProp) {
    await Property.findByIdAndUpdate(existingProp._id, payload, { new: true });
  } else {
    await Property.create(payload);
  }
};

// @desc    Create a new Rent Property listing
// @route   POST /api/rent-properties
exports.createRentProperty = async (req, res) => {
  try {
    const title = (req.body.title || "").trim();
    const location = (req.body.location || "").trim();
    const propertyType = (req.body.propertyType || "").trim();
    const ownerName = (req.body.ownerName || req.body.owner || req.body.name || "").trim();
    const mobile = (req.body.mobile || req.body.phone || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();

    if (!title) {
      return res.status(400).json({ success: false, message: "Property title is required" });
    }
    if (!location) {
      return res.status(400).json({ success: false, message: "Property location is required" });
    }
    if (!propertyType) {
      return res.status(400).json({ success: false, message: "Property type is required" });
    }
    if (!ownerName) {
      return res.status(400).json({ success: false, message: "Full name is required" });
    }
    if (!mobile) {
      return res.status(400).json({ success: false, message: "Mobile number is required" });
    }
    if (!email) {
      return res.status(400).json({ success: false, message: "Email address is required" });
    }

    const rawNearby = parseJSON(req.body.nearbyPlaces, []);
    const nearbyPlaces = Array.isArray(rawNearby)
      ? rawNearby
          .filter((n) => n && (String(n.name || "").trim() || String(n.distance || "").trim()))
          .map((n) => ({
            name: String(n.name || "").trim(),
            distance: String(n.distance || "").trim(),
          }))
      : [];

    const amenities = parseJSON(req.body.amenities, []);

    const doc = await RentProperty.create({
      title,
      location,
      propertyType,
      availableFrom: (req.body.availableFrom || "").trim(),
      description: (req.body.description || "").trim(),
      bhkConfig: (req.body.bhkConfig || "").trim(),
      bathrooms: (req.body.bathrooms || "").trim(),
      balconies: (req.body.balconies || "").trim(),
      totalFloors: (req.body.totalFloors || "").trim(),
      propertyFloor: (req.body.propertyFloor || "").trim(),
      carpetArea: (req.body.carpetArea || "").trim(),
      builtUpArea: (req.body.builtUpArea || "").trim(),
      furnishingStatus: (req.body.furnishingStatus || "").trim(),
      facing: (req.body.facing || "").trim(),
      monthlyRent: parseNum(req.body.monthlyRent ?? req.body.rent),
      securityDeposit: parseNum(req.body.securityDeposit),
      maintenanceCharges: parseNum(req.body.maintenanceCharges),
      maintenanceType: req.body.maintenanceType || "",
      preferredLeaseDuration: (req.body.preferredLeaseDuration || "").trim(),
      noticePeriod: (req.body.noticePeriod || "").trim(),
      preferredTenantType: req.body.preferredTenantType || "Any Suitable Tenant",
      petPolicy: req.body.petPolicy || "Not Allowed",
      amenities: Array.isArray(amenities) ? amenities : [],
      images: req.rentImageUrls || [],
      floorPlans: req.rentFloorPlanUrls || [],
      youtubeUrl: (req.body.youtubeUrl || "").trim(),
      nearbyPlaces,
      ownerName,
      mobile,
      email,
      ownerRole: req.body.ownerRole === "Agent / Broker" ? "Agent / Broker" : "Owner",
      confirmedAccuracy:
        req.body.confirmedAccuracy !== undefined
          ? req.body.confirmedAccuracy === true || req.body.confirmedAccuracy === "true"
          : true,
      status: req.body.status || "Request",
      publishStatus: req.body.publishStatus === "Published" ? "Published" : "Draft",
      tenant: (req.body.tenant || "").trim(),
    });

    if (doc.publishStatus === "Published") {
      await syncPublishedRentToProperty(doc);
    }

    res.status(201).json({
      success: true,
      message: "Rental property listing submitted successfully",
      data: doc,
    });
  } catch (error) {
    console.error("Create rent property error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create rental property",
    });
  }
};

// @desc    Get all Rent Property listings
// @route   GET /api/rent-properties
exports.getRentProperties = async (req, res) => {
  try {
    const { status, propertyType, location, search, publishStatus } = req.query;
    const filter = {};
    if (status && status !== "All" && status !== "All Status") filter.status = status;
    if (propertyType && propertyType !== "All Property Type") filter.propertyType = propertyType;
    if (location && location !== "All Location") {
      filter.location = { $regex: location, $options: "i" };
    }
    if (publishStatus && ["Draft", "Published"].includes(publishStatus)) {
      filter.publishStatus = publishStatus;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { ownerName: { $regex: search, $options: "i" } },
        { mobile: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const list = await RentProperty.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: list.length,
      data: list,
    });
  } catch (error) {
    console.error("Get rent properties error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch rental properties",
    });
  }
};

// @desc    Get single Rent Property by ID
// @route   GET /api/rent-properties/:id
exports.getRentPropertyById = async (req, res) => {
  try {
    const doc = await RentProperty.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Rental property not found" });
    }
    res.status(200).json({ success: true, data: doc });
  } catch (error) {
    console.error("Get rent property error:", error);
    res.status(500).json({ success: false, message: error.message || "Failed to fetch rental property" });
  }
};

// @desc    Update Rent Property
// @route   PUT /api/rent-properties/:id
exports.updateRentProperty = async (req, res) => {
  try {
    const existing = await RentProperty.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Rental property not found" });
    }

    const updates = { ...req.body };

    if (updates.rent !== undefined && updates.monthlyRent === undefined) {
      updates.monthlyRent = updates.rent;
    }
    if (updates.phone !== undefined && updates.mobile === undefined) {
      updates.mobile = updates.phone;
    }
    if (updates.owner !== undefined && updates.ownerName === undefined) {
      updates.ownerName = updates.owner;
    }

    if (updates.monthlyRent !== undefined) updates.monthlyRent = parseNum(updates.monthlyRent);
    if (updates.securityDeposit !== undefined) updates.securityDeposit = parseNum(updates.securityDeposit);
    if (updates.maintenanceCharges !== undefined) updates.maintenanceCharges = parseNum(updates.maintenanceCharges);

    if (updates.amenities !== undefined) {
      updates.amenities = parseJSON(updates.amenities, []);
    }
    if (updates.nearbyPlaces !== undefined) {
      const rawNearby = parseJSON(updates.nearbyPlaces, []);
      updates.nearbyPlaces = Array.isArray(rawNearby)
        ? rawNearby
            .filter((n) => n && (String(n.name || "").trim() || String(n.distance || "").trim()))
            .map((n) => ({
              name: String(n.name || "").trim(),
              distance: String(n.distance || "").trim(),
            }))
        : [];
    }

    if (req.body.existingImages !== undefined) {
      const kept = parseJSON(req.body.existingImages, []);
      (existing.images || []).filter((img) => !kept.includes(img)).forEach(deleteFile);
      updates.images = [...kept, ...(req.rentImageUrls || [])];
    } else if (req.rentImageUrls && req.rentImageUrls.length > 0) {
      updates.images = [...(existing.images || []), ...req.rentImageUrls];
    }

    if (req.body.existingFloorPlans !== undefined) {
      const keptFp = parseJSON(req.body.existingFloorPlans, []);
      (existing.floorPlans || []).filter((fp) => !keptFp.includes(fp)).forEach(deleteFile);
      updates.floorPlans = [...keptFp, ...(req.rentFloorPlanUrls || [])];
    } else if (req.rentFloorPlanUrls && req.rentFloorPlanUrls.length > 0) {
      updates.floorPlans = [...(existing.floorPlans || []), ...req.rentFloorPlanUrls];
    }

    delete updates.existingImages;
    delete updates.existingFloorPlans;

    const doc = await RentProperty.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    await syncPublishedRentToProperty(doc);

    res.status(200).json({
      success: true,
      message: "Rental property updated successfully",
      data: doc,
    });
  } catch (error) {
    console.error("Update rent property error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update rental property",
    });
  }
};

// @desc    Toggle publishStatus (Draft <-> Published)
// @route   PATCH /api/rent-properties/:id/publish
exports.togglePublishRentProperty = async (req, res) => {
  try {
    const existing = await RentProperty.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Rental property not found" });
    }

    const nextStatus =
      req.body?.publishStatus && ["Draft", "Published"].includes(req.body.publishStatus)
        ? req.body.publishStatus
        : existing.publishStatus === "Published"
          ? "Draft"
          : "Published";

    existing.publishStatus = nextStatus;
    await existing.save();
    await syncPublishedRentToProperty(existing);

    res.status(200).json({
      success: true,
      message: `Rental property ${nextStatus === "Published" ? "published" : "moved to draft"}`,
      data: existing,
    });
  } catch (error) {
    console.error("Toggle publish rent property error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to toggle publish status",
    });
  }
};

// @desc    Bulk update or delete Rent Properties
// @route   PATCH /api/rent-properties/bulk
exports.bulkUpdateRentProperties = async (req, res) => {
  try {
    const { ids, action, status } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, message: "No listing IDs provided" });
    }

    if (action === "delete") {
      const docs = await RentProperty.find({ _id: { $in: ids } });
      docs.forEach((d) => {
        (d.images || []).forEach(deleteFile);
        (d.floorPlans || []).forEach(deleteFile);
      });
      await RentProperty.deleteMany({ _id: { $in: ids } });
      await Property.deleteMany({ rentPropertyId: { $in: ids } });
      return res.status(200).json({ success: true, message: `${ids.length} rental listing(s) deleted` });
    }

    if (status) {
      await RentProperty.updateMany({ _id: { $in: ids } }, { $set: { status } });
      return res.status(200).json({ success: true, message: `${ids.length} rental listing(s) updated` });
    }

    return res.status(400).json({ success: false, message: "Invalid bulk action" });
  } catch (error) {
    console.error("Bulk rent property error:", error);
    res.status(500).json({ success: false, message: error.message || "Bulk action failed" });
  }
};

// @desc    Delete single Rent Property
// @route   DELETE /api/rent-properties/:id
exports.deleteRentProperty = async (req, res) => {
  try {
    const doc = await RentProperty.findByIdAndDelete(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Rental property not found" });
    }
    (doc.images || []).forEach(deleteFile);
    (doc.floorPlans || []).forEach(deleteFile);
    await Property.deleteOne({ rentPropertyId: doc._id });

    res.status(200).json({
      success: true,
      message: "Rental property deleted successfully",
    });
  } catch (error) {
    console.error("Delete rent property error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete rental property",
    });
  }
};
