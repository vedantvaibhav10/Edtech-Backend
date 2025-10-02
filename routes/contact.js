const express = require("express");
const router = express.Router();
const ContactUsController = require("../controllers/ContactUs");

router.post("/", ContactUsController.contactUs);

module.exports = router;
