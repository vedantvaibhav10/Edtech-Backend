const mailSender = require("../utils/mailSender");

exports.contactUs = async (req, res) => {
  try {
    const { firstName, lastName, email, message } = req.body;
    if (!firstName || !lastName || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Send email to admin
    const adminEmail = process.env.CONTACT_RECEIVER_EMAIL;
    const userFullName = `${firstName} ${lastName}`;
    const adminMailBody = `
      <h3>New Contact Us Message</h3>
      <p><strong>Name:</strong> ${userFullName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong> ${message}</p>
    `;
    await mailSender(adminEmail, "New Contact Us Message", adminMailBody);

    // Send confirmation email to user
    const userMailBody = `
      <h3>Thank you for contacting us!</h3>
      <p>Hi ${userFullName},</p>
      <p>Your message has been received. We'll get in touch with you as soon as possible.</p>
    `;
    await mailSender(email, "Contact Confirmation", userMailBody);

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
