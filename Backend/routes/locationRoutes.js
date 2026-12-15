const express = require("express");
const router = express.Router();
const {
  getStates,
  getCitiesByState,
  createLocation,
  getLocations,
  updateLocation,
  toggleLocationStatus,
  deleteLocation,
} = require("../controller/locationController");

router.get("/states", getStates);
router.get("/cities", getCitiesByState);
router.get("/", getLocations);
router.post("/", createLocation);
router.put("/:id", updateLocation);
router.patch("/:id/status", toggleLocationStatus);
router.delete("/:id", deleteLocation);

module.exports = router;
