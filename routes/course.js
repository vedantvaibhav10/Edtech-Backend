const express = require("express");
const router = express.Router();
const CourseController = require("../controllers/Course");

router.post("/create", CourseController.createCourse);
// Add more course routes as needed

module.exports = router;
