const multer = require("multer");
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const uploadDir = path.join(__dirname, "../uploads/brands");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed for brand logos"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

const uploadBrandLogo = upload.single("logo");

const processBrandLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      return next();
    }

    const fileName = `brand-${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;
    const filePath = path.join(uploadDir, fileName);

    await sharp(req.file.buffer)
      .rotate()
      .resize({ width: 500, height: 300, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 92 })
      .toFile(filePath);

    req.brandLogoUrl = `/uploads/brands/${fileName}`;
    next();
  } catch (error) {
    console.error("Brand logo processing error:", error);
    res.status(500).json({
      success: false,
      message: "Error processing brand logo image",
    });
  }
};

module.exports = { uploadBrandLogo, processBrandLogo };
