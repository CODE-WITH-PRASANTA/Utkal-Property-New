const mongoose = require("mongoose");

const sellRentListingSchema = new mongoose.Schema(
  {
    listingType: {
      type: String,
      enum: ["sell", "rent"],
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    propertyType: {
      type: String,
      trim: true,
      default: "Apartment",
    },
    category: {
      type: String,
      trim: true,
      default: "Residential",
    },
    area: {
      type: String,
      trim: true,
      default: "",
    },
    superArea: { type: String, trim: true, default: "" },
    builtArea: { type: String, trim: true, default: "" },
    carpetArea: { type: String, trim: true, default: "" },
    balcony: { type: String, trim: true, default: "" },
    plotLength: { type: String, trim: true, default: "" },
    plotBreadth: { type: String, trim: true, default: "" },
    plotArea: { type: String, trim: true, default: "" },
    landUse: { type: String, trim: true, default: "" },
    officeType: { type: String, trim: true, default: "" },
    totalUnits: { type: String, trim: true, default: "" },
    unitConfigs: [
      {
        type: { type: String, trim: true, default: "" },
        quantity: { type: String, trim: true, default: "" },
      },
    ],
    bedrooms: {
      type: String,
      trim: true,
      default: "",
    },
    bathrooms: {
      type: String,
      trim: true,
      default: "",
    },
    bedroomDims: [{ type: mongoose.Schema.Types.Mixed }],
    bathroomDims: [{ type: mongoose.Schema.Types.Mixed }],
    balconyDims: [{ type: mongoose.Schema.Types.Mixed }],
    facing: {
      type: String,
      trim: true,
      default: "",
    },
    furnishing: {
      type: String,
      trim: true,
      default: "",
    },
    price: {
      type: Number,
      default: 0,
    },
    priceBasis: { type: String, trim: true, default: "" },
    rent: {
      type: Number,
      default: 0,
    },
    psf: {
      type: Number,
      default: 0,
    },
    rera: {
      type: String,
      trim: true,
      default: "",
    },
    availability: {
      type: String,
      trim: true,
      default: "",
    },
    amenities: [{ type: String }],
    images: [{ type: String }],
    floorPlans: [{ type: String }],
    brochurePdf: { type: String, default: "" },
    youtubeUrl: { type: String, trim: true, default: "" },
    nearbyPlaces: [
      {
        name: { type: String, trim: true, default: "" },
        distance: { type: String, trim: true, default: "" },
      },
    ],
    ownerName: {
      type: String,
      required: [true, "Owner name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
    tenant: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      trim: true,
      default: "New",
    },
    publishStatus: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SellRentListing", sellRentListingSchema);
