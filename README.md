# EdTech Server

A robust backend server for an EdTech platform, built with Node.js, Express, and MongoDB. This project powers user authentication, course management, payments, and more for a modern online learning experience.

## Features

- **User Authentication:** Secure login, registration, and password reset with OTP verification.
- **Course Management:** Create, update, and manage courses, categories, sections, and subsections.
- **Profile Management:** User profiles with editable details and avatars.
- **Contact Us:** Users can send messages to admins and receive confirmation emails.
- **Ratings & Reviews:** Students can rate and review courses.
- **Payments:** (Razorpay integration ready) Secure payment processing for course enrollment.
- **Email Notifications:** Automated emails for important actions (enrollment, contact, password reset).
- **RESTful API:** Well-structured endpoints for all resources.

## Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB & Mongoose**
- **JWT Authentication**
- **Nodemailer** (for emails)
- **Razorpay** (for payments)
- **Cloudinary** (for image uploads)
- **dotenv** (for environment variables)

## Project Structure

```
server/
├── config/           # Database and payment configs
├── controllers/      # Route handler logic
├── middlewares/      # Auth and other middlewares
├── models/           # Mongoose schemas
├── routes/           # API route definitions
├── utils/            # Utility functions (mail, image upload)
├── .env              # Environment variables (not committed)
├── .gitignore        # Files/folders to ignore in git
├── index.js          # Main server entry point
└── README.md         # Project documentation
```

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd server
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment variables:**
   - Copy `.env.example` to `.env` and fill in your secrets (MongoDB URI, JWT secret, email credentials, Razorpay keys, etc.)
4. **Start the server:**
   ```bash
   npm run dev
   ```
   The server runs on `http://localhost:4000` by default.

## API Endpoints

- `/api/auth` - Authentication (login, register, OTP, password reset)
- `/api/category` - Course categories
- `/api/course` - Courses
- `/api/contact` - Contact form
- `/api/profile` - User profiles
- `/api/payments` - Payments (Razorpay)
- `/api/rating` - Ratings & reviews
- `/api/section` - Course sections
- `/api/subsection` - Course subsections

## Environment Variables

Create a `.env` file in the root with:

```
MONGODB_URL=your_mongodb_uri
JWT_SECRET=your_jwt_secret
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_email_password
RAZORPAY_KEY=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret
CLOUD_NAME=your_cloudinary_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
PORT=4000
```

## Acknowledgements

- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Razorpay](https://razorpay.com/)
- [Cloudinary](https://cloudinary.com/)
- [Nodemailer](https://nodemailer.com/)
