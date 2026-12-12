const Newsletter = require("../model/Newsletter");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter
exports.subscribeNewsletter = async (req, res) => {
  try {
    const { email, agreedToTerms } = req.body;

    if (!email || !String(email).trim()) {
      return res.status(400).json({
        success: false,
        message: "Email address is required",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    if (agreedToTerms === false) {
      return res.status(400).json({
        success: false,
        message: "Please agree to the terms & conditions",
      });
    }

    const existing = await Newsletter.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(200).json({
        success: true,
        alreadySubscribed: true,
        message: "You are already subscribed to our newsletter!",
        data: existing,
      });
    }

    const subscription = await Newsletter.create({
      email: normalizedEmail,
      agreedToTerms: agreedToTerms !== undefined ? Boolean(agreedToTerms) : true,
      status: "New",
      source: "Footer Newsletter",
    });

    res.status(201).json({
      success: true,
      message: "Thank you for subscribing to our newsletter!",
      data: subscription,
    });
  } catch (error) {
    console.error("Newsletter subscribe error:", error);
    if (error.code === 11000) {
      return res.status(200).json({
        success: true,
        alreadySubscribed: true,
        message: "You are already subscribed to our newsletter!",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message || "Failed to subscribe to newsletter",
    });
  }
};

// @desc    Get all newsletter subscribers
// @route   GET /api/newsletter
exports.getNewsletters = async (_req, res) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: subscribers.length,
      data: subscribers,
    });
  } catch (error) {
    console.error("Get newsletters error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch newsletter subscribers",
    });
  }
};

// @desc    Update newsletter subscriber status/email
// @route   PUT /api/newsletter/:id
exports.updateNewsletter = async (req, res) => {
  try {
    const { email, status } = req.body;
    const updates = {};
    if (email !== undefined) updates.email = String(email).trim().toLowerCase();
    if (status && ["New", "In Progress", "Closed"].includes(status)) {
      updates.status = status;
    }

    const updated = await Newsletter.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Newsletter subscriber not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Subscriber updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("Update newsletter error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update subscriber",
    });
  }
};

// @desc    Delete newsletter subscriber
// @route   DELETE /api/newsletter/:id
exports.deleteNewsletter = async (req, res) => {
  try {
    const deleted = await Newsletter.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Newsletter subscriber not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Subscriber deleted successfully",
    });
  } catch (error) {
    console.error("Delete newsletter error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete subscriber",
    });
  }
};
