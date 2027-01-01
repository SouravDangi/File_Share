import multer from "multer";

// Files are kept in memory and streamed to Cloudinary; nothing hits disk.
// 10 MB max, only pdf / png / jpg / jpeg / txt / zip by extension.
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    cb(null, /\.(pdf|png|jpg|jpeg|txt|zip)$/i.test(file.originalname)),
});
