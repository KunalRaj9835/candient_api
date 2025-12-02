const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const candidatesController = require("../controllers/candidates.controller");

router.post("/apply", upload, candidatesController.applyForJob);

module.exports = router;
