const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: "Untitled Property" },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    builderName: { type: String, trim: true, default: "" },
    location: { type: String, trim: true, default: "" },
    description: { type: String, default: "" },

    category: {
      type: String,
      default: "Residential",
      trim: true,
    },
    propertyType: {
      type: String,
      default: "Apartment",
      trim: true,
    },
    listingType: {
      type: String,
      enum: ["sale", "rent"],
      default: "sale",
      set: (v) => (String(v || "").trim().toLowerCase() === "rent" ? "rent" : "sale"),
    },
    status: {
      type: String,
      enum: ["Active", "Inactive", "Pending", "Draft", "Under Construction", "Sold", "Ready to Move", "Upcoming"],
      default: "Active",
    },

    price: { type: Number },
    pricePerSqft: { type: Number },
    bookingAmount: { type: Number },
    rera: { type: String, trim: true, default: "" },
    projectArea: { type: String, default: "" },
    superArea: { type: String, default: "" },
    builtArea: { type: String, default: "" },
    carpetArea: { type: String, default: "" },
    balcony: { type: String, default: "" },
    plotLength: { type: String, default: "" },
    plotBreadth: { type: String, default: "" },
    plotArea: { type: String, default: "" },
    landUse: { type: String, default: "" },
    officeType: { type: String, default: "" },
    totalUnits: { type: String, default: "" },
    unitConfigs: [
      {
        type: { type: String, trim: true, default: "" },
        quantity: { type: String, trim: true, default: "" },
      },
    ],
    priceBasis: { type: String, default: "" },
    furnishing: { type: String, default: "" },
    houses: { type: Number },
    floors: { type: String, default: "" },
    bedrooms: { type: String, default: "" },
    bathrooms: { type: String, default: "" },
    bedroomDims: [{ type: mongoose.Schema.Types.Mixed }],
    bathroomDims: [{ type: mongoose.Schema.Types.Mixed }],
    balconyDims: [{ type: mongoose.Schema.Types.Mixed }],
    parking: { type: String, default: "" },
    facing: { type: String, default: "" },
    overlooking: { type: String, default: "" },
    maintenance: { type: Number },
    rental: { type: Number },
    possession: { type: Date },
    ownerName: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    email: { type: String, trim: true, default: "" },
    sellRentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SellRentListing",
      default: null,
      index: true,
    },
    rentPropertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RentProperty",
      default: null,
      index: true,
    },

    amenities: [{ type: String }],
    images: [{ type: String }],
    youtubeUrl: { type: String, trim: true, default: "" },
    brochurePdf: { type: String, default: "" },
    floorPlans: [{ type: String }],
    nearbyPlaces: [
      {
        name: { type: String, default: "" },
        distance: { type: String, default: "" },
      },
    ],

    metaTitle: { type: String, maxlength: 120, default: "" },
    metaDescription: { type: String, maxlength: 300, default: "" },

    isFeatured: { type: Boolean, default: false },
    isBestProperty: { type: Boolean, default: false },
    isNewProject: { type: Boolean, default: false },

    isDraft: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
