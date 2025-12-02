const multer = require("multer");

const storage = multer.memoryStorage();

module.exports = multer({
  storage: storage,
}).fields([
  { name: "resume", maxCount: 1 },
  { name: "cover_letter", maxCount: 1 },
  { name: "other_document", maxCount: 1 }
]);
