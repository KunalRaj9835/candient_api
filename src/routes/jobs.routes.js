const express = require("express");
const router = express.Router();
const jobsController = require("../controllers/jobs.controller");

router.get("/", jobsController.getAllJobs);
router.get("/:id", jobsController.getJobById);

module.exports = router;
