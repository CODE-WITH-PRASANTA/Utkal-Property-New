const express = require("express");
const router = express.Router();
const {
  createBrand,
  getBrands,
  updateBrand,
  deleteBrand,
} = require("../controller/brandController");
const {
  uploadBrandLogo,
  processBrandLogo,
} = require("../middleware/brandUpload");

router.get("/", getBrands);
router.post("/", uploadBrandLogo, processBrandLogo, createBrand);
router.put("/:id", uploadBrandLogo, processBrandLogo, updateBrand);
router.delete("/:id", deleteBrand);

module.exports = router;
