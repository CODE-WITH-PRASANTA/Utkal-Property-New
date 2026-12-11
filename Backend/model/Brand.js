const mongoose = require("mongoose");

const brandSchema = new mongoose.Schema(
  {
    logo: {
      type: String,
      required: [true, "Brand logo is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Brand", brandSchema);
