const multer = require("multer");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const testimonialDir = path.join(__dirname, "..", "uploads", "testimonials");
fs.mkdirSync(testimonialDir, { recursive: true });

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
    if (!allowed.includes(file.mimetype.toLowerCase())) {
      return cb(new Error("Only PNG, JPG, JPEG and WEBP image files are allowed"));
    }
    cb(null, true);
  },
});

const uploadTestimonialImage = (req, res, next) => {
  const contentType = req.headers["content-type"] || "";
  if (!contentType.includes("multipart/form-data")) {
    return next();
  }
  return upload.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
    return next();
  });
};

const convertTestimonialImageToWebp = async (req, res, next) => {
  try {
    if (!req.file) {
      return next();
    }

    const name = `testimonial-${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;
    const outputPath = path.join(testimonialDir, name);

    await sharp(req.file.buffer)
      .rotate()
      .resize({ width: 500, height: 500, fit: "cover", position: "top" })
      .webp({ quality: 85 })
      .toFile(outputPath);

    req.testimonialImageUrl = `/uploads/testimonials/${name}`;
    return next();
  } catch (error) {
    console.error("Testimonial image conversion error:", error);
    return res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = { uploadTestimonialImage, convertTestimonialImageToWebp };
