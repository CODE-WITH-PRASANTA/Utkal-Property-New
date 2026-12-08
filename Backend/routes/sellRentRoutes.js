const express = require("express");
const router = express.Router();
const { upload, processSellRentImages } = require("../middleware/sellRentUpload");
const {
  createListing,
  getListings,
  getListingById,
  updateListing,
  bulkUpdateListings,
  togglePublishListing,
  deleteListing,
} = require("../controller/sellRentController");

router.get("/", getListings);
router.get("/:id", getListingById);
router.post("/", upload, processSellRentImages, createListing);
router.patch("/bulk", bulkUpdateListings);
router.patch("/:id/publish", togglePublishListing);
router.put("/:id", upload, processSellRentImages, updateListing);
router.delete("/:id", deleteListing);

module.exports = router;
