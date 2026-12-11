const multer = require("multer");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const sellRentDir = path.join(__dirname, "..", "uploads", "sellrent");
fs.mkdirSync(sellRentDir, { recursive: true });

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const mime = file.mimetype.toLowerCase();
    const imgAllowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (file.fieldname === "brochurePdf") {
      if (mime !== "application/pdf") {
        return cb(new Error("Brochure must be a PDF file"));
      }
      return cb(null, true);
    }
    if (file.fieldname === "floorPlans") {
      if (![...imgAllowed, "application/pdf"].includes(mime)) {
        return cb(new Error("Floor plans must be PNG, JPG, JPEG, WEBP, or PDF"));
      }
      return cb(null, true);
    }
    if (!imgAllowed.includes(mime)) {
      return cb(new Error("Only PNG, JPG, JPEG, and WEBP images are allowed"));
    }
    return cb(null, true);
  },
}).fields([
  { name: "images", maxCount: 10 },
  { name: "floorPlans", maxCount: 10 },
  { name: "brochurePdf", maxCount: 1 },
]);

const processSellRentImages = async (req, res, next) => {
  try {
    req.imageUrls = [];
    req.floorPlanUrls = [];
    req.brochureUrl = "";

    const imageFiles = req.files?.images || [];
    for (const file of imageFiles) {
      const name = `sr-${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;
      await sharp(file.buffer)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(path.join(sellRentDir, name));
      req.imageUrls.push(`/uploads/sellrent/${name}`);
    }

    const floorPlanFiles = req.files?.floorPlans || [];
    for (const file of floorPlanFiles) {
      if (file.mimetype.toLowerCase() === "application/pdf") {
        const name = `fp-${Date.now()}-${Math.round(Math.random() * 1e9)}.pdf`;
        fs.writeFileSync(path.join(sellRentDir, name), file.buffer);
        req.floorPlanUrls.push(`/uploads/sellrent/${name}`);
      } else {
        const name = `fp-${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;
        await sharp(file.buffer)
          .rotate()
          .resize({ width: 1600, withoutEnlargement: true })
          .webp({ quality: 85 })
          .toFile(path.join(sellRentDir, name));
        req.floorPlanUrls.push(`/uploads/sellrent/${name}`);
      }
    }

    const brochureFiles = req.files?.brochurePdf || [];
    if (brochureFiles.length > 0) {
      const bFile = brochureFiles[0];
      const bName = `brochure-${Date.now()}-${Math.round(Math.random() * 1e9)}.pdf`;
      fs.writeFileSync(path.join(sellRentDir, bName), bFile.buffer);
      req.brochureUrl = `/uploads/sellrent/${bName}`;
    }

    next();
  } catch (error) {
    console.error("Error processing sell/rent files:", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = { upload, processSellRentImages };
