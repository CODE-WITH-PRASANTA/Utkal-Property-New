const multer = require("multer");
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const uploadDir = path.join(__dirname, "../uploads/rent-properties");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  if (file.fieldname === "floorPlans" && file.mimetype === "application/pdf") {
    return cb(null, true);
  }
  if (file.mimetype && file.mimetype.startsWith("image/")) {
    return cb(null, true);
  }
  cb(new Error("Only image files (and PDF for floor plans) are allowed"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

const uploadRentFiles = upload.fields([
  { name: "images", maxCount: 15 },
  { name: "floorPlans", maxCount: 5 },
]);

const processRentFiles = async (req, res, next) => {
  try {
    req.rentImageUrls = [];
    req.rentFloorPlanUrls = [];

    if (req.files && Array.isArray(req.files.images)) {
      for (let i = 0; i < req.files.images.length; i += 1) {
        const file = req.files.images[i];
        const fileName = `rent-img-${Date.now()}-${i}-${Math.round(Math.random() * 1e6)}.webp`;
        const filePath = path.join(uploadDir, fileName);

        await sharp(file.buffer)
          .rotate()
          .resize({ width: 1600, withoutEnlargement: true })
          .webp({ quality: 82 })
          .toFile(filePath);

        req.rentImageUrls.push(`/uploads/rent-properties/${fileName}`);
      }
    }

    if (req.files && Array.isArray(req.files.floorPlans)) {
      for (let i = 0; i < req.files.floorPlans.length; i += 1) {
        const file = req.files.floorPlans[i];
        if (file.mimetype === "application/pdf") {
          const pdfName = `rent-fp-${Date.now()}-${i}-${Math.round(Math.random() * 1e6)}.pdf`;
          const pdfPath = path.join(uploadDir, pdfName);
          await fs.promises.writeFile(pdfPath, file.buffer);
          req.rentFloorPlanUrls.push(`/uploads/rent-properties/${pdfName}`);
        } else {
          const fpName = `rent-fp-${Date.now()}-${i}-${Math.round(Math.random() * 1e6)}.webp`;
          const fpPath = path.join(uploadDir, fpName);
          await sharp(file.buffer)
            .rotate()
            .resize({ width: 1600, withoutEnlargement: true })
            .webp({ quality: 84 })
            .toFile(fpPath);
          req.rentFloorPlanUrls.push(`/uploads/rent-properties/${fpName}`);
        }
      }
    }

    next();
  } catch (error) {
    console.error("Rent property file processing error:", error);
    res.status(500).json({
      success: false,
      message: "Error processing uploaded rent property files",
    });
  }
};

module.exports = { uploadRentFiles, processRentFiles };
