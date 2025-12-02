const express = require("express");

const newsletterRoutes = require("./newsletter.routes");
const contactRoutes = require("./contact.routes");

const jobsRoutes = require("./jobs.routes");
const candidatesRoutes = require("./candidates.routes");

const router = express.Router();

router.use("/newsletter", newsletterRoutes);
router.use("/contact", contactRoutes);

router.use("/jobs", jobsRoutes);
router.use("/candidates", candidatesRoutes);

module.exports = router;
