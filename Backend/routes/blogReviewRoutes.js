const express = require("express");
const {
  createBlogReview,
  getBlogReviews,
  updateBlogReviewStatus,
  deleteBlogReview,
} = require("../controller/blogReviewController");

const router = express.Router();

router.post("/", createBlogReview);
router.get("/", getBlogReviews);
router.patch("/:id/status", updateBlogReviewStatus);
router.delete("/:id", deleteBlogReview);

module.exports = router;
