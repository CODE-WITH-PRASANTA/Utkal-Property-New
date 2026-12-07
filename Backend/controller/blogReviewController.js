const BlogReview = require("../model/BlogReview");
const Blog = require("../model/Blog");

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// @desc    Create a new blog comment/review (saved as Draft, prevents duplicates)
// @route   POST /api/blog-reviews
const createBlogReview = async (req, res) => {
  try {
    const { blogId, blogSlug, blogTitle, name, message } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: "Please provide your name" });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: "Please write your comment" });
    }
    if (!blogSlug && !blogId) {
      return res.status(400).json({ success: false, message: "Blog identification is missing" });
    }

    const cleanName = name.trim();
    const cleanMessage = message.trim();
    const cleanSlug = (blogSlug || "").toLowerCase().trim();

    // Resolve the actual Blog document
    let blogDoc = null;
    if (blogId && /^[a-f\d]{24}$/i.test(blogId)) {
      blogDoc = await Blog.findById(blogId);
    }
    if (!blogDoc && cleanSlug) {
      blogDoc = await Blog.findOne({ slug: cleanSlug });
    }

    const finalSlug = blogDoc ? blogDoc.slug : cleanSlug;
    const finalBlogId = blogDoc
      ? blogDoc._id
      : blogId && /^[a-f\d]{24}$/i.test(blogId)
      ? blogId
      : undefined;
    const finalTitle = blogTitle || (blogDoc ? blogDoc.title : "Blog");

    // Prevent duplicate comment on the same blog (case-insensitive name + message)
    const dupQuery = {
      $or: [
        { blogSlug: finalSlug },
        ...(finalBlogId ? [{ blog: finalBlogId }] : []),
      ],
      name: { $regex: `^${escapeRegex(cleanName)}$`, $options: "i" },
      message: { $regex: `^${escapeRegex(cleanMessage)}$`, $options: "i" },
    };

    const existing = await BlogReview.findOne(dupQuery);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Duplicate comment: you have already submitted this comment for this blog.",
      });
    }

    const review = await BlogReview.create({
      blog: finalBlogId,
      blogSlug: finalSlug,
      blogTitle: finalTitle,
      name: cleanName,
      message: cleanMessage,
      status: "Draft",
    });

    return res.status(201).json({
      success: true,
      message: "Thank You for review",
      data: review,
    });
  } catch (error) {
    console.error("Error creating blog comment:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit comment",
    });
  }
};

// @desc    Get blog comments/reviews (filterable by blogId, blogSlug, status, search)
// @route   GET /api/blog-reviews
const getBlogReviews = async (req, res) => {
  try {
    const { blogId, blogSlug, status, search } = req.query;

    const filter = {};
    if (status && status !== "All") {
      filter.status = status;
    }

    const blogMatchers = [];
    if (blogSlug) {
      blogMatchers.push({ blogSlug: blogSlug.toLowerCase().trim() });
    }
    if (blogId && /^[a-f\d]{24}$/i.test(blogId)) {
      blogMatchers.push({ blog: blogId });
    }
    if (blogMatchers.length > 0) {
      filter.$or = blogMatchers;
    }

    if (search && search.trim()) {
      const rx = { $regex: search.trim(), $options: "i" };
      filter.$and = [
        ...(filter.$and || []),
        {
          $or: [
            { name: rx },
            { message: rx },
            { blogTitle: rx },
            { blogSlug: rx },
          ],
        },
      ];
    }

    const reviews = await BlogReview.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: reviews.length,
      data: reviews,
    });
  } catch (error) {
    console.error("Error fetching blog comments:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch blog comments",
    });
  }
};

// @desc    Update blog comment status (Draft <-> Published)
// @route   PATCH /api/blog-reviews/:id/status
const updateBlogReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Draft", "Published", "Rejected"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const review = await BlogReview.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ success: false, message: "Blog comment not found" });
    }

    return res.status(200).json({
      success: true,
      message: `Comment status updated to ${status}`,
      data: review,
    });
  } catch (error) {
    console.error("Error updating blog comment status:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update comment status",
    });
  }
};

// @desc    Delete a blog comment
// @route   DELETE /api/blog-reviews/:id
const deleteBlogReview = async (req, res) => {
  try {
    const review = await BlogReview.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: "Blog comment not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Blog comment deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting blog comment:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete blog comment",
    });
  }
};

module.exports = {
  createBlogReview,
  getBlogReviews,
  updateBlogReviewStatus,
  deleteBlogReview,
};
