const fs = require("fs");
const path = require("path");
const SellRentListing = require("../model/SellRentListing");
const Property = require("../model/Property");

const slugify = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const syncPublishedProperty = async (sellDoc) => {
  if (!sellDoc) return;
  if (sellDoc.publishStatus !== "Published") {
    await Property.deleteOne({ sellRentId: sellDoc._id });
    return;
  }

  let existingProp = await Property.findOne({ sellRentId: sellDoc._id });
  let slug = existingProp?.slug;
  if (!slug) {
    slug = slugify(sellDoc.title) || `property-${sellDoc._id.toString().slice(-6)}`;
    const conflict = await Property.findOne({ slug });
    if (conflict) {
      slug = `${slug}-${sellDoc._id.toString().slice(-4)}`;
    }
  }

  const areaStr = sellDoc.superArea || sellDoc.builtArea || sellDoc.plotArea || sellDoc.area || "";
  const payload = {
    sellRentId: sellDoc._id,
    title: sellDoc.title || "Untitled Property",
    slug,
    location: sellDoc.location || "",
    description: sellDoc.description || "",
    category: sellDoc.category || "Residential",
    propertyType: sellDoc.propertyType || "Apartment",
    listingType: sellDoc.listingType === "rent" ? "rent" : "sale",
    status: "Active",
    isDraft: false,
    price: sellDoc.price || 0,
    pricePerSqft: sellDoc.psf || undefined,
    priceBasis: sellDoc.priceBasis || "",
    rental: sellDoc.rent || undefined,
    rera: sellDoc.rera || "",
    projectArea: sellDoc.plotArea || sellDoc.area || "",
    superArea: areaStr,
    builtArea: sellDoc.builtArea || "",
    carpetArea: sellDoc.carpetArea || "",
    balcony: sellDoc.balcony || "",
    plotLength: sellDoc.plotLength || "",
    plotBreadth: sellDoc.plotBreadth || "",
    plotArea: sellDoc.plotArea || "",
    landUse: sellDoc.landUse || "",
    officeType: sellDoc.officeType || "",
    totalUnits: sellDoc.totalUnits || "",
    unitConfigs: Array.isArray(sellDoc.unitConfigs) ? sellDoc.unitConfigs : [],
    bedrooms: sellDoc.bedrooms || "",
    bathrooms: sellDoc.bathrooms || "",
    bedroomDims: Array.isArray(sellDoc.bedroomDims) ? sellDoc.bedroomDims : [],
    bathroomDims: Array.isArray(sellDoc.bathroomDims) ? sellDoc.bathroomDims : [],
    balconyDims: Array.isArray(sellDoc.balconyDims) ? sellDoc.balconyDims : [],
    facing: sellDoc.facing || "",
    furnishing: sellDoc.furnishing || "",
    amenities: Array.isArray(sellDoc.amenities) ? sellDoc.amenities : [],
    images: Array.isArray(sellDoc.images) ? sellDoc.images : [],
    floorPlans: Array.isArray(sellDoc.floorPlans) ? sellDoc.floorPlans : [],
    brochurePdf: sellDoc.brochurePdf || "",
    youtubeUrl: sellDoc.youtubeUrl || "",
    nearbyPlaces: Array.isArray(sellDoc.nearbyPlaces) ? sellDoc.nearbyPlaces : [],
    ownerName: sellDoc.ownerName || "",
    phone: sellDoc.phone || "",
    email: sellDoc.email || "",
  };

  if (existingProp) {
    await Property.findByIdAndUpdate(existingProp._id, payload, { new: true });
  } else {
    await Property.create(payload);
  }
};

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
  if (!url) return;
  try {
    const filePath = path.join(__dirname, "..", url.replace(/^\//, ""));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch (e) {
    console.error("Failed to delete file:", url, e.message);
  }
};

// @desc    Create sell or rent property request
// @route   POST /api/sell-rent
const createListing = async (req, res) => {
  try {
    const listingType = req.body.listingType === "rent" ? "rent" : "sell";
    const title = (req.body.title || "").trim();
    const ownerName = (req.body.ownerName || req.body.owner || req.body.name || "").trim();
    const phone = (req.body.phone || req.body.mobile || "").trim();

    if (!title) {
      return res.status(400).json({ success: false, message: "Property title is required" });
    }
    if (!ownerName) {
      return res.status(400).json({ success: false, message: "Owner name is required" });
    }
    if (!phone) {
      return res.status(400).json({ success: false, message: "Phone number is required" });
    }

    const defaultStatus = listingType === "rent" ? "Request" : "New";

    const rawNearby = parseJSON(req.body.nearbyPlaces, []);
    const nearbyPlaces = rawNearby
      .filter((item) => item && (String(item.name || "").trim() || String(item.distance || "").trim()))
      .map((item) => ({
        name: String(item.name || "").trim(),
        distance: String(item.distance || "").trim(),
      }));

    const doc = await SellRentListing.create({
      listingType,
      title,
      location: (req.body.location || "").trim(),
      description: (req.body.description || "").trim(),
      propertyType: req.body.propertyType || req.body.type || "Apartment",
      category: req.body.category || "Residential",
      area: req.body.area || "",
      superArea: req.body.superArea || "",
      builtArea: req.body.builtArea || "",
      carpetArea: req.body.carpetArea || "",
      balcony: req.body.balcony || "",
      plotLength: req.body.plotLength || "",
      plotBreadth: req.body.plotBreadth || "",
      plotArea: req.body.plotArea || "",
      landUse: req.body.landUse || "",
      officeType: req.body.officeType || "",
      totalUnits: req.body.totalUnits || "",
      unitConfigs: parseJSON(req.body.unitConfigs, []),
      bedrooms: req.body.bedrooms || "",
      bathrooms: req.body.bathrooms || "",
      bedroomDims: parseJSON(req.body.bedroomDims, []),
      bathroomDims: parseJSON(req.body.bathroomDims, []),
      balconyDims: parseJSON(req.body.balconyDims, []),
      facing: req.body.facing || "",
      furnishing: req.body.furnishing || "",
      price: parseNum(req.body.price),
      priceBasis: (req.body.priceBasis || "").trim(),
      rent: parseNum(req.body.rent),
      psf: parseNum(req.body.psf),
      rera: (req.body.rera || "").trim(),
      availability: req.body.availability || req.body.date || "",
      amenities: parseJSON(req.body.amenities, []),
      images: req.imageUrls || [],
      floorPlans: req.floorPlanUrls || [],
      brochurePdf: req.brochureUrl || "",
      youtubeUrl: (req.body.youtubeUrl || "").trim(),
      nearbyPlaces,
      ownerName,
      phone,
      email: (req.body.email || "").trim().toLowerCase(),
      tenant: (req.body.tenant || "").trim(),
      status: req.body.status || defaultStatus,
      publishStatus: req.body.publishStatus === "Published" ? "Published" : "Draft",
      notes: (req.body.notes || "").trim(),
    });

    return res.status(201).json({
      success: true,
      message: `${listingType === "rent" ? "Rent" : "Sell"} property submitted successfully`,
      data: doc,
    });
  } catch (error) {
    console.error("Error creating sell/rent listing:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to submit listing" });
  }
};

// @desc    Get sell or rent listings
// @route   GET /api/sell-rent
const getListings = async (req, res) => {
  try {
    const filter = {};
    if (req.query.listingType && ["sell", "rent"].includes(req.query.listingType)) {
      filter.listingType = req.query.listingType;
    }
    if (req.query.publishStatus && ["Draft", "Published"].includes(req.query.publishStatus)) {
      filter.publishStatus = req.query.publishStatus;
    }
    const list = await SellRentListing.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      total: list.length,
      data: list,
    });
  } catch (error) {
    console.error("Error fetching sell/rent listings:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to fetch listings" });
  }
};

// @desc    Get single sell or rent listing by ID
// @route   GET /api/sell-rent/:id
const getListingById = async (req, res) => {
  try {
    const doc = await SellRentListing.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }
    return res.status(200).json({ success: true, data: doc });
  } catch (error) {
    console.error("Error fetching listing:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to fetch listing" });
  }
};

// @desc    Update sell or rent listing
// @route   PUT /api/sell-rent/:id
const updateListing = async (req, res) => {
  try {
    const existing = await SellRentListing.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }

    const updates = { ...req.body };
    if (req.body.owner && !req.body.ownerName) updates.ownerName = req.body.owner;
    if (req.body.type && !req.body.propertyType) updates.propertyType = req.body.type;
    if (req.body.date && !req.body.availability) updates.availability = req.body.date;
    if (req.body.price !== undefined) updates.price = parseNum(req.body.price);
    if (req.body.rent !== undefined) updates.rent = parseNum(req.body.rent);
    if (req.body.psf !== undefined) updates.psf = parseNum(req.body.psf);

    if (req.body.amenities !== undefined) updates.amenities = parseJSON(req.body.amenities, existing.amenities);
    if (req.body.unitConfigs !== undefined) updates.unitConfigs = parseJSON(req.body.unitConfigs, existing.unitConfigs);
    if (req.body.bedroomDims !== undefined) updates.bedroomDims = parseJSON(req.body.bedroomDims, existing.bedroomDims);
    if (req.body.bathroomDims !== undefined) updates.bathroomDims = parseJSON(req.body.bathroomDims, existing.bathroomDims);
    if (req.body.balconyDims !== undefined) updates.balconyDims = parseJSON(req.body.balconyDims, existing.balconyDims);

    if (req.body.nearbyPlaces !== undefined) {
      const rawNearby = parseJSON(req.body.nearbyPlaces, []);
      updates.nearbyPlaces = rawNearby
        .filter((item) => item && (String(item.name || "").trim() || String(item.distance || "").trim()))
        .map((item) => ({
          name: String(item.name || "").trim(),
          distance: String(item.distance || "").trim(),
        }));
    }

    if (req.body.existingImages !== undefined) {
      const kept = parseJSON(req.body.existingImages, []);
      (existing.images || []).filter((img) => !kept.includes(img)).forEach(deleteFile);
      updates.images = [...kept, ...(req.imageUrls || [])];
    } else if (req.imageUrls && req.imageUrls.length > 0) {
      updates.images = [...(existing.images || []), ...req.imageUrls];
    }

    if (req.body.existingFloorPlans !== undefined) {
      const keptPlans = parseJSON(req.body.existingFloorPlans, []);
      (existing.floorPlans || []).filter((fp) => !keptPlans.includes(fp)).forEach(deleteFile);
      updates.floorPlans = [...keptPlans, ...(req.floorPlanUrls || [])];
    } else if (req.floorPlanUrls && req.floorPlanUrls.length > 0) {
      updates.floorPlans = [...(existing.floorPlans || []), ...req.floorPlanUrls];
    }

    if (req.brochureUrl) {
      if (existing.brochurePdf) deleteFile(existing.brochurePdf);
      updates.brochurePdf = req.brochureUrl;
    } else if (req.body.existingBrochurePdf === "") {
      if (existing.brochurePdf) deleteFile(existing.brochurePdf);
      updates.brochurePdf = "";
    }

    delete updates.existingImages;
    delete updates.existingFloorPlans;
    delete updates.existingBrochurePdf;

    const doc = await SellRentListing.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    await syncPublishedProperty(doc);

    return res.status(200).json({
      success: true,
      message: "Listing updated successfully",
      data: doc,
    });
  } catch (error) {
    console.error("Error updating listing:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to update listing" });
  }
};

// @desc    Bulk update or delete sell/rent listings
// @route   PATCH /api/sell-rent/bulk
const bulkUpdateListings = async (req, res) => {
  try {
    const { ids, action, status } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, message: "No listing IDs provided" });
    }
    if (action === "delete") {
      const docs = await SellRentListing.find({ _id: { $in: ids } });
      docs.forEach((d) => {
        (d.images || []).forEach(deleteFile);
        (d.floorPlans || []).forEach(deleteFile);
        if (d.brochurePdf) deleteFile(d.brochurePdf);
      });
      await SellRentListing.deleteMany({ _id: { $in: ids } });
      await Property.deleteMany({ sellRentId: { $in: ids } });
      return res.status(200).json({ success: true, message: `${ids.length} listing(s) deleted` });
    }
    if (status) {
      await SellRentListing.updateMany({ _id: { $in: ids } }, { $set: { status } });
      return res.status(200).json({ success: true, message: `${ids.length} listing(s) updated` });
    }
    return res.status(400).json({ success: false, message: "Invalid bulk action" });
  } catch (error) {
    console.error("Error in bulk sell/rent action:", error);
    return res.status(500).json({ success: false, message: error.message || "Bulk action failed" });
  }
};

// @desc    Toggle or update publishStatus (Draft <-> Published)
// @route   PATCH /api/sell-rent/:id/publish
const togglePublishListing = async (req, res) => {
  try {
    const existing = await SellRentListing.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }
    const nextPublishStatus =
      req.body?.publishStatus && ["Draft", "Published"].includes(req.body.publishStatus)
        ? req.body.publishStatus
        : existing.publishStatus === "Published"
        ? "Draft"
        : "Published";

    existing.publishStatus = nextPublishStatus;
    await existing.save();
    await syncPublishedProperty(existing);

    return res.status(200).json({
      success: true,
      message: `Listing marked as ${nextPublishStatus}`,
      data: existing,
    });
  } catch (error) {
    console.error("Error toggling publish status:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to update publish status" });
  }
};

// @desc    Delete sell or rent listing
// @route   DELETE /api/sell-rent/:id
const deleteListing = async (req, res) => {
  try {
    const doc = await SellRentListing.findByIdAndDelete(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }
    (doc.images || []).forEach(deleteFile);
    (doc.floorPlans || []).forEach(deleteFile);
    if (doc.brochurePdf) deleteFile(doc.brochurePdf);
    await Property.deleteOne({ sellRentId: doc._id });
    return res.status(200).json({
      success: true,
      message: "Listing deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting listing:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to delete listing" });
  }
};

module.exports = {
  createListing,
  getListings,
  getListingById,
  updateListing,
  bulkUpdateListings,
  togglePublishListing,
  deleteListing,
};
