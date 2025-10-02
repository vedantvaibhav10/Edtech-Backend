const express = require("express");
const router = express.Router();
const CategoryController = require("../controllers/Category");

router.post("/create", CategoryController.createCategory);
router.get("/all", CategoryController.showAllCategories);

module.exports = router;
