const multer = require("multer");
const path = require("path");

function crearUploader(subcarpeta) {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join("/app/uploads", subcarpeta));
    },
    filename: (req, file, cb) => {
      const unico = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
      cb(null, `${unico}${path.extname(file.originalname)}`);
    },
  });

  const fileFilter = (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Solo se permiten archivos en formato PDF."), false);
    }
  };

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 }, // Máximo 10MB
  });
}

module.exports = { crearUploader };
