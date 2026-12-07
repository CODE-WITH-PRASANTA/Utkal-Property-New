const fs = require("fs");
const path = require("path");
const Testimonial = require("../model/Testimonial");

const deleteLocalFile = (url) => {
  if (!url || !url.startsWith("/uploads/")) return;
  try {
    const filePath = path.join(__dirname, "..", url.replace(/^\//, ""));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.error("Failed to delete testimonial image:", url, err.message);
  }
};

// @desc    Create a new testimonial (defaults to Draft unless explicitly Published)
// @route   POST /api/testimonials
const createTestimonial = async (req, res) => {
  try {
    const name = String(req.body?.name || "").trim();
    const message = String(req.body?.message || "").trim();

    if (!name) {
      return res.status(400).json({ success: false, message: "Name is required" });
    }
    if (!message) {
      return res.status(400).json({ success: false, message: "Review message is required" });
    }

    const ratingNum = Math.max(1, Math.min(5, Number(req.body?.rating) || 5));
    const status = req.body?.status === "Published" ? "Published" : "Draft";

    const doc = await Testimonial.create({
      name,
      role: String(req.body?.role || "").trim(),
      location: String(req.body?.location || "").trim(),
      rating: ratingNum,
      message,
      image: req.testimonialImageUrl || String(req.body?.image || "").trim(),
      status,
    });

    return res.status(201).json({
      success: true,
      message: status === "Published" ? "Testimonial published successfully" : "Thank You for review",
      data: doc,
    });
  } catch (error) {
    console.error("Error creating testimonial:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to save testimonial" });
  }
};

// @desc    Get all testimonials (filter by status & search)
// @route   GET /api/testimonials
const getTestimonials = async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== "All") {
      filter.status = status;
    }
    if (search && search.trim()) {
      const rx = { $regex: search.trim(), $options: "i" };
      filter.$or = [{ name: rx }, { role: rx }, { location: rx }, { message: rx }];
    }

    const list = await Testimonial.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      total: list.length,
      data: list,
    });
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to fetch testimonials" });
  }
};

// @desc    Get single testimonial by ID
// @route   GET /api/testimonials/:id
const getTestimonialById = async (req, res) => {
  try {
    const doc = await Testimonial.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    }
    return res.status(200).json({ success: true, data: doc });
  } catch (error) {
    console.error("Error fetching testimonial:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to fetch testimonial" });
  }
};

// @desc    Update testimonial
// @route   PUT /api/testimonials/:id
const updateTestimonial = async (req, res) => {
  try {
    const existing = await Testimonial.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    }

    const updates = {};
    if (req.body.name !== undefined) updates.name = String(req.body.name).trim();
    if (req.body.role !== undefined) updates.role = String(req.body.role).trim();
    if (req.body.location !== undefined) updates.location = String(req.body.location).trim();
    if (req.body.message !== undefined) updates.message = String(req.body.message).trim();
    if (req.body.rating !== undefined) updates.rating = Math.max(1, Math.min(5, Number(req.body.rating) || 5));
    if (req.body.status && ["Draft", "Published"].includes(req.body.status)) updates.status = req.body.status;

    if (req.testimonialImageUrl) {
      deleteLocalFile(existing.image);
      updates.image = req.testimonialImageUrl;
    } else if (req.body.existingImage === "") {
      deleteLocalFile(existing.image);
      updates.image = "";
    }

    const updated = await Testimonial.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Testimonial updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating testimonial:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to update testimonial" });
  }
};

// @desc    Toggle testimonial status (Draft <-> Published)
// @route   PATCH /api/testimonials/:id/status
const toggleTestimonialStatus = async (req, res) => {
  try {
    const existing = await Testimonial.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    }

    const nextStatus =
      req.body?.status && ["Draft", "Published"].includes(req.body.status)
        ? req.body.status
        : existing.status === "Published"
        ? "Draft"
        : "Published";

    existing.status = nextStatus;
    await existing.save();

    return res.status(200).json({
      success: true,
      message: `Testimonial marked as ${nextStatus}`,
      data: existing,
    });
  } catch (error) {
    console.error("Error updating testimonial status:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to update status" });
  }
};

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
const deleteTestimonial = async (req, res) => {
  try {
    const doc = await Testimonial.findByIdAndDelete(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    }
    deleteLocalFile(doc.image);
    return res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting testimonial:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to delete testimonial" });
  }
};

module.exports = {
  createTestimonial,
  getTestimonials,
  getTestimonialById,
  updateTestimonial,
  toggleTestimonialStatus,
  deleteTestimonial,
};
