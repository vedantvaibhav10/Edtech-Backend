const RatingAndReview = require("../models/RatingAndReview");
const Course = require("../models/Course");


//createRating
exports.createRating = async (req,res) => {
    try{
        //get user id
        const userId = req.user.id;
        //fetch Data from req body
        const {rating,review,courseId} = req.body;
        //check if user is enrolled or not
        const courseDetails = await Course.findOne({
            _id:courseId,
            studentsEnrolled:{$elemMatch: {$eq:userId}},
        });

        if(!courseDetails)
        {
            return res.status(400).json({
                success:false,
                message:"Student is not enrolled in this course",
            });
        }
        


        //check if user already reviwed


        const alreadyReviewed = await RatingAndReview.findOne({
            user:userId,
            course:courseId,
        });
        if (alreadyReviewed) {
          return res.status(400).json({
            success: false,
            message: "Student has already reviewed for this course",
          });
        }
        //create rating and review
        const ratingReview = await RatingAndReview.create({
          rating,
          review,
          course: courseId,
          user: userId,
        });
        //update course with this rating/review
        const updatedCourseDetails = await Course.findByIdAndUpdate(
          courseId,
          {
            $push: { ratingAndReviews: ratingReview._id },
          },
          { new: true }
        ).populate("ratingAndReviews");

        console.log('Updated Course Details:', updatedCourseDetails);
        //return response
        return res.status(200).json({
          success: true,
          message: "Rating and Review added successfully",
          data: updatedCourseDetails,
        });
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Cannot add review and rating",
            error:error.message,
        });

    }
}


//getAverageRating

exports.getAverageRating = async (req,res) => {
    try{
      //get course id
      const courseId = req.body.courseId;

      //calculate average
      const result = await RatingAndReview.aggregate([
        { $match: { course: new mongoose.Types.ObjectId(courseId) } },
        {
          $group: {
            _id: null,
            averageRating: { $avg: "$rating" },
          },
        },
      ]);
      //return rating
      if (result.length > 0) {
        return res.status(200).json({
          success: true,
          message: "Average rating fetched successfully",
          averageRating: result[0].averageRating,
        });
      }
      //if no ratings found
      else {
        return res.status(200).json({
          success: true,
          message: "No ratings found for this course",
          averageRating: 0,
        });
      }
    }
    catch(error)
    {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Cannot fetch average rating",
            error:error.message,
        });
    }
};
            

        




//getAllRating

exports.getAllRating = async (req,res) => {
    try{
        //get course id
        const allReviews = await RatingAndReview.find({})
        .sort({rating:"desc"})
        .populate({
            path:"user",
        select:"firstName lastName email image",
    }).populate({
        path:"course",
        select:"courseName",
    }).exec();

    //return response

        return res.status(200).json({
            success:true,
            message:"All reviews fetched successfully",
            data:allReviews,
        });
    }
    catch(error)
    {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Cannot fetch reviews",
            error:error.message,
        });
    }
};