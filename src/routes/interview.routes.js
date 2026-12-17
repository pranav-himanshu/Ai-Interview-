const express = require('express');
// const authMiddleware = require('../middleware/auth.middleware');
const authMiddleware = require('../middlewares/auth.middleware');
const interviewController = require('../controllers/interview.controller');
const upload = require('../middlewares/file.middleware');

const interviewRouter = express.Router();

// post @route, @access Private. @ description: Generate new interview report based on resume, self-description, and job description

// acess is private then we have to use middleware to check if user is authenticated or not. we will use auth middleware for that

interviewRouter.post("/",authMiddleware.authUser, upload.single('resume'), interviewController.generateInterviewReportController);




module.exports = interviewRouter;