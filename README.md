🚀 AI Career Assist

An AI-powered Career Guidance and Resume Analysis Platform that helps students and job seekers improve their career journey through resume management, skill analysis, and personalized career support.

📌 Project Overview

AI Career Assist is a full-stack web application developed using React, Node.js, Express.js, and MySQL. It provides a modern interface for user authentication, resume uploading, and career guidance.

✨ Features

- 🔐 User Registration & Login
- 👤 Secure Authentication
- 📄 Resume Upload
- 📊 User Dashboard
- 🎯 Career Guidance
- 📱 Responsive UI
- 🗄️ MySQL Database Integration
- 🔒 Password Encryption using BCrypt
- 🔑 JWT Authentication

🛠️ Tech Stack

Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Lucide React Icons

 Backend
- Node.js
- Express.js

Database
- MySQL

Authentication
- JWT (JSON Web Token)
- BCrypt

 Version Control
- Git
-GitHub


📂 Project Structure


AI-Career-Assist/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│
└── README.md




⚙️ Installation

Clone Repository

bash
git clone https://github.com/hiteshgunupudi/AI-Career-Assist.git


Go to Project Folder

bash
cd AI-Career-Assist



Frontend

bash
cd frontend
npm install
npm run dev


Runs on:


http://localhost:5173




Backend

bash
cd backend
npm install
npm run dev


Runs on:


http://localhost:5000




Database Setup

1. Open MySQL Workbench.
2. Create a database:

sql
CREATE DATABASE ai_career_assist;


3. Import or create the required tables.
4. Update your `.env` file.



Environment Variables

Create a `.env` file inside the backend folder.

env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ai_career_assist

JWT_SECRET=your_secret_key




API Endpoints

 Register


POST /api/auth/register

 Login


POST /api/auth/login




 Future Enhancements

- 🤖 AI Resume Analysis
- 📈 ATS Resume Score
- 💼 Live Job Recommendations
- 🎤 AI Mock Interview
- 🎓 Personalized Learning Roadmap
- ☁️ Cloud Database Deployment
- 📧 Email Notifications



License

This project is developed for educational and academic purposes.
