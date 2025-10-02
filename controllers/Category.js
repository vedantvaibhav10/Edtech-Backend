const category = require("../models/category");

//create Category handler function

exports.createCategory = async (req, res) => {
  try {
    //fetch name and description from request body
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status.json({
        success: false,
        message: "All fields are required",
      });
    }
    // create entry in DB

    const categoryDetails = await category.create({
      name: name,
      description: description,
    });
    console.log(categoryDetails);

    //return response
    return res.status(200).json({
      success: true,
      message: "Category created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//get all category handler function

exports.showAllCategories = async (req, res) => {
  try {
    const allCategories = category.find({}, { name: true, description: true });

    return res.status(200).json({
      success: true,
      message: "All categories returned successfully",
      allCategories,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
