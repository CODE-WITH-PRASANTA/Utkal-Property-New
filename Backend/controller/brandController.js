const fs = require("fs");
const path = require("path");
const Brand = require("../model/Brand");

const removeLogoFile = (logoPath) => {
  if (!logoPath || typeof logoPath !== "string") return;
  const normalized = logoPath.replace(/^\/+/, "");
  const fullPath = path.join(__dirname, "..", normalized);
  if (fs.existsSync(fullPath)) {
    fs.unlink(fullPath, (err) => {
      if (err) console.error("Error removing brand logo file:", err.message);
    });
  }
};

exports.createBrand = async (req, res) => {
  try {
    const logo = req.brandLogoUrl;
    if (!logo) {
      return res.status(400).json({
        success: false,
        message: "Please upload a brand logo image",
      });
    }

    const brand = await Brand.create({
      logo,
      status: "Active",
    });

    res.status(201).json({
      success: true,
      message: "Brand logo uploaded successfully",
      data: brand,
    });
  } catch (error) {
    console.error("Create brand error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to upload brand logo",
    });
  }
};

exports.getBrands = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) {
      filter.status = status;
    }

    const brands = await Brand.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: brands,
    });
  } catch (error) {
    console.error("Get brands error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch brands",
    });
  }
};

exports.updateBrand = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    const previousLogo = brand.logo;
    if (req.brandLogoUrl) {
      brand.logo = req.brandLogoUrl;
    }

    if (req.body.status && ["Active", "Inactive"].includes(req.body.status)) {
      brand.status = req.body.status;
    }

    await brand.save();

    if (req.brandLogoUrl && previousLogo && previousLogo !== req.brandLogoUrl) {
      removeLogoFile(previousLogo);
    }

    res.status(200).json({
      success: true,
      message: "Brand updated successfully",
      data: brand,
    });
  } catch (error) {
    console.error("Update brand error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update brand",
    });
  }
};

exports.deleteBrand = async (req, res) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id);
    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    removeLogoFile(brand.logo);

    res.status(200).json({
      success: true,
      message: "Brand deleted successfully",
    });
  } catch (error) {
    console.error("Delete brand error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete brand",
    });
  }
};
