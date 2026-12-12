const express = require("express");
const router = express.Router();
const {
  subscribeNewsletter,
  getNewsletters,
  updateNewsletter,
  deleteNewsletter,
} = require("../controller/newsletterController");

router.post("/", subscribeNewsletter);
router.get("/", getNewsletters);
router.put("/:id", updateNewsletter);
router.delete("/:id", deleteNewsletter);

module.exports = router;
