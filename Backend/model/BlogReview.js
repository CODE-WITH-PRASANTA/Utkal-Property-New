const mongoose = require("mongoose");

const blogReviewSchema = new mongoose.Schema(
  {
    blog: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Blog",
      required: false,
    },
    blogSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    blogTitle: {
      type: String,
      default: "",
      trim: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Comment message is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["Draft", "Published", "Rejected"],
      default: "Draft",
    },
  },
  { timestamps: true }
);

blogReviewSchema.index({ blogSlug: 1, name: 1, message: 1 });

module.exports = mongoose.model("BlogReview", blogReviewSchema);
