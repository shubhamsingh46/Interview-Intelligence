# Interview Intelligence

![Project Badge](https://img.shields.io/badge/Interview%20Intelligence-production-blue)
![Tech Stack](https://img.shields.io/badge/Stack-MERN%20%2B%20AI-blueviolet)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Project Overview

**Interview Intelligence** is an AI-powered interview preparation platform designed to help candidates confidently prepare for technical and behavioral interviews. The system analyzes a candidate's resume, self-description, and target job description to generate personalized questions, model answers, skill gap insights, and matching scores.

## 💡 Why This Project?

Modern recruitment is competitive and time-sensitive. Candidates often struggle to create tailored interview prep content for specific roles. Interview Intelligence solves this problem by:

- converting resumes and job descriptions into actionable interview practice
- identifying skills gaps and alignment with target roles
- generating realistic technical and behavioral questions with AI-crafted answers
- enabling recruiters and hiring managers to evaluate candidate readiness more efficiently

## ✨ Features

- User registration and secure login
- JWT-based authentication and authorization
- Resume upload and parsing
- Job description analysis
- Self-description/profile analysis
- AI-generated technical interview questions
- AI-generated behavioral interview questions
- AI-generated situational questions and model answers
- Resume vs job description match scoring
- Skill gap analysis and insights
- Personalized interview readiness reports
- Protected routes and role-aware access
- RESTful API architecture

## 🏗️ System Architecture

Interview Intelligence follows a modern web architecture with a clear separation of concerns:

- Frontend: React.js with SCSS for styling and React Router for navigation
- Backend: Node.js and Express.js for RESTful API services
- Database: MongoDB with Mongoose for schema modeling
- Authentication: JWT for sessionless security
- AI Integration: Google Gemini AI for content generation and interviewing intelligence
- File Upload: Multer for secure resume handling

## 🧰 Tech Stack

- React.js
- SCSS
- React Router
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Google Gemini AI
- Multer

## 📁 Folder Structure

```bash
interview/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
├── .env.example
└── README.md
```

## ⚙️ Installation Guide

1. Clone the repository:

```bash
git clone https://github.com/your-username/interview-intelligence.git
cd interview-intelligence
```

2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

4. Create environment variables using `.env.example` as a template.

5. Start the app:

```bash
# In backend folder
npm run dev

# In frontend folder
npm start
```

## 🔑 Environment Variables

Create a `.env` file in the backend folder and add values for:

```bash
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
RESUME_UPLOAD_PATH=./uploads
```

## 🧩 API Endpoints

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/auth/register` | POST | Register a new user |
| `/api/auth/login` | POST | Authenticate and return JWT |
| `/api/auth/me` | GET | Get authenticated user profile |
| `/api/resume/upload` | POST | Upload resume file |
| `/api/job/analyze` | POST | Analyze job description |
| `/api/profile/analyze` | POST | Analyze self-description/profile |
| `/api/interview/questions` | POST | Generate interview questions and answers |
| `/api/report` | GET | Fetch interview readiness report |

## 🧪 Usage Instructions

1. Register an account or login with existing credentials.
2. Upload your resume to let the system parse your skills and experience.
3. Submit your target job description to generate role-specific insights.
4. Provide a self-description or profile summary for deeper question personalization.
5. Review the generated interview questions, model answers, match score, and skill gap analysis.
6. Use the personalized report to focus your preparation.

## 📸 Screenshots

> Add screenshots here later to showcase the main dashboard, question generation, and report views.

- Screenshot 1: Landing page
- Screenshot 2: Resume upload flow
- Screenshot 3: AI-generated interview question results

## 🚀 Future Enhancements

- Add resume parsing with OCR and enhanced document extraction
- Support multiple role comparisons and multi-job analysis
- Add admin dashboard for recruiters and hiring managers
- Integrate video interview practice with speech evaluation
- Add progress tracking and personalized learning paths

## 🎓 Learning Outcomes

- Built a full-stack MERN application with frontend and backend separation
- Implemented JWT-based authentication and protected API routes
- Designed and modeled data in MongoDB with Mongoose
- Developed REST APIs for interview preparation workflows
- Integrated Google Gemini AI for advanced content generation
- Practiced prompt engineering for high-quality AI output

## 🙋 Author

**Interview Intelligence** developed by [Your Name]

- GitHub: https://github.com/your-username
- LinkedIn: https://www.linkedin.com/in/your-profile

---

Thank you for reviewing Interview Intelligence. This repository demonstrates a strong combination of AI integration, interview preparation automation, and secure full-stack development.
