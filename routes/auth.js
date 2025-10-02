const express = require("express");
const router = express.Router();
const AuthController = require("../controllers/Auth");
const ResetPasswordController = require("../controllers/ResetPassword");

router.post("/login", AuthController.login);
router.post("/register", AuthController.signUp);
router.post("/reset-password", ResetPasswordController.resetPasswordToken);
router.post("/send-otp", AuthController.sendOTP);

module.exports = router;
