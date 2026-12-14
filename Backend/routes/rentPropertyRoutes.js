const express = require("express");
const router = express.Router();
const {
  createRentProperty,
  getRentProperties,
  getRentPropertyById,
  updateRentProperty,
  togglePublishRentProperty,
  bulkUpdateRentProperties,
  deleteRentProperty,
} = require("../controller/rentPropertyController");
const {
  uploadRentFiles,
  processRentFiles,
} = require("../middleware/rentPropertyUpload");

router.get("/", getRentProperties);
router.get("/:id", getRentPropertyById);
router.post("/", uploadRentFiles, processRentFiles, createRentProperty);
router.patch("/bulk", bulkUpdateRentProperties);
router.patch("/:id/publish", togglePublishRentProperty);
router.put("/:id", uploadRentFiles, processRentFiles, updateRentProperty);
router.delete("/:id", deleteRentProperty);

module.exports = router;
