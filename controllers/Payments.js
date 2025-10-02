const { instance } = require("../config/razorpay");
const Course = require("../models/Course");
const User = require("../models/User");
const mailSender = require("../utils/mailSender");
// const {courseEnrollmentEmail} = require("../mailTemplates/courseEnrollmentEmail");

//capture the payment and initiate the razorpay order
exports.capturePayment = async (req, res) => {
  //get courseId and UserId
  const { course_id } = req.body;
  const userId = req.user.id;
  //validation

  //valid courseid
  if (!course_id) {
    return res.json({
      success: false,
      message: "Please enter valid course Id",
    });
  }

  //valid courseDetail
  let course;
  try {
    course = await Course.findById(course_id);
    if (!course) {
      return res.json({
        success: false,
        message: "Could not find the course",
      });
    }

    //check if user already paid for the same course
    const uid = new mongoose.Types.ObjectId(userId);
    if (course.studentsEnrolled.includes(uid)) {
      return res.json({
        success: false,
        message: "Student is already enrolled",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }

  //order create
  const amount = course.price;
  const currency = "INR";

  const options = {
    amount: amount * 100,
    currency,
    receipt: Math.random(Date.now()).toString(),
    notes: {
      courseId: course_id,
      userId,
    },
  };
  try {
    //initiate the payment using razorpay instance
    const paymentResponse = await instance.orders.create(options);
    console.log("Payment Response : ", paymentResponse);

    //return response
    return res.status(200).json({
      success: true,
      message: "Razorpay order created",
      courseName: course.courseName,
      courseDescription: course.courseDescription,
      thumbnail: course.thumbnail,
      orderId: paymentResponse.id,
      currency: paymentResponse.currency,
      amount: paymentResponse.amount,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not initiate order",
      error: error.message,
    });
  }
};

//verify signature of razorpay and server

exports.verifySignature = async (req, res) => {
  const webhookSecret = "12345678";

  const signature = req.headers["x-razorpay-signature"];

  const shasum = crypto.createHmac("sha256", webhookSecret);

  shasum.update(JSON.stringify(req.body));

  const digest = shasum.digest("hex");

  if (signature === digest) {
    console.log("Payment is authorised");

    const { courseId, userId } = req.body.payload.payment.entity.notes;

    try {
      //find the course and enroll the student in the course
      const enrolledCourse = await Course.findOneAndUpdate(
        { _id: courseId },
        {
          $push: { studentsEnrolled: userId },
        },
        { new: true }
      );
      if (!enrolledCourse) {
        return res.status(500).json({
          success: false,
          message: "Course not found",
        });
      }
      console.log(enrolledCourse);

      //find the student and add the course to their enrolled courses
      const enrolledStudent = await User.findOneAndUpdate(
        { _id: userId },
        { $push: { courses: courseId } },
        { new: true }
      );
      console.log(enrolledStudent);

      //send mail to student for successful enrollment
      // const emailResponse = await mailSender(
      //     enrolledStudent.email,
      //     "Congratulations! You are enrolled in a new course",
      //     courseEnrollmentEmail(enrolledStudent.firstName,enrolledCourse.courseName),
      // );
      // console.log("Email Response : ",emailResponse);

      return res.status(200).json({
        success: true,
        message:
          "Signature verified and student enrolled in the course successfully",
        enrolledCourse,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  } else {
    return res.status(400).json({
      success: false,
      message: "Invalid signature",
    });
  }
};
