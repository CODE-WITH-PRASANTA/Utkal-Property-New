const mongoose = require("mongoose");

const rentPropertySchema = new mongoose.Schema(
  {
    // 1. Basic Information
    title: { type: String, required: [true, "Property title is required"], trim: true },
    location: { type: String, required: [true, "Property location is required"], trim: true },
    propertyType: { type: String, required: [true, "Property type is required"], trim: true },
    availableFrom: { type: String, default: "" },
    description: { type: String, trim: true, default: "" },

    // 2. Property Specifications
    bhkConfig: { type: String, trim: true, default: "" },
    bathrooms: { type: String, trim: true, default: "" },
    balconies: { type: String, trim: true, default: "" },
    totalFloors: { type: String, trim: true, default: "" },
    propertyFloor: { type: String, trim: true, default: "" },
    carpetArea: { type: String, trim: true, default: "" },
    builtUpArea: { type: String, trim: true, default: "" },
    furnishingStatus: { type: String, trim: true, default: "" },
    facing: { type: String, trim: true, default: "" },

    // 3. Rental & Payment Details
    monthlyRent: { type: Number, required: [true, "Monthly rent is required"], default: 0 },
    securityDeposit: { type: Number, default: 0 },
    maintenanceCharges: { type: Number, default: 0 },
    maintenanceType: {
      type: String,
      enum: ["Included in Rent", "Extra", "Not Applicable", ""],
      default: "",
    },
    preferredLeaseDuration: { type: String, trim: true, default: "" },
    noticePeriod: { type: String, trim: true, default: "" },

    // 4. Tenant Preferences
    preferredTenantType: {
      type: String,
      enum: ["Family", "Bachelors", "Students", "Working Professionals", "Any Suitable Tenant", ""],
      default: "Any Suitable Tenant",
    },
    petPolicy: {
      type: String,
      enum: ["Pets Allowed", "Not Allowed", "Discuss", ""],
      default: "Not Allowed",
    },

    // 5. Facilities & Amenities
    amenities: [{ type: String, trim: true }],

    // 6. Property Photos & Documents
    images: [{ type: String }],
    floorPlans: [{ type: String }],
    youtubeUrl: { type: String, trim: true, default: "" },

    // 7. Nearby Places
    nearbyPlaces: [
      {
        name: { type: String, trim: true, default: "" },
        distance: { type: String, trim: true, default: "" },
      },
    ],

    // 8. Owner Information
    ownerName: { type: String, required: [true, "Full name is required"], trim: true },
    mobile: { type: String, required: [true, "Mobile number is required"], trim: true },
    email: { type: String, required: [true, "Email address is required"], trim: true, lowercase: true },
    ownerRole: {
      type: String,
      enum: ["Owner", "Agent / Broker"],
      default: "Owner",
    },
    confirmedAccuracy: { type: Boolean, default: true },

    // Admin management fields
    status: {
      type: String,
      enum: ["Available", "Request", "Rented", "In Review"],
      default: "Request",
    },
    publishStatus: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
    },
    tenant: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RentProperty", rentPropertySchema);
