const express = require("express");
const router = express.Router();
const {
  uploadTestimonialImage,
  convertTestimonialImageToWebp,
} = require("../middleware/testimonialUpload");
const {
  createTestimonial,
  getTestimonials,
  getTestimonialById,
  updateTestimonial,
  toggleTestimonialStatus,
  deleteTestimonial,
} = require("../controller/testimonialController");

router.get("/", getTestimonials);
router.get("/:id", getTestimonialById);
router.post("/", uploadTestimonialImage, convertTestimonialImageToWebp, createTestimonial);
router.put("/:id", uploadTestimonialImage, convertTestimonialImageToWebp, updateTestimonial);
router.patch("/:id/status", toggleTestimonialStatus);
router.delete("/:id", deleteTestimonial);

module.exports = router;
