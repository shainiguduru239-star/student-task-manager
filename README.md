# Student Task Manager

A task management web application designed to help students organize their daily activities, track deadlines, and manage their tasks efficiently.

## Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Set task priorities (High, Medium, Low)
- Set due dates
- View total, pending, and completed task counts

## Technologies Used

**Frontend**
- React.js
- CSS
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

## Project Structure

```text
student-task-manager/
├── client/       # React frontend
├── server/       # Node.js backend
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd student-task-manager
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

Add your MongoDB connection string and required environment variables.

Never upload your `.env` file to GitHub.

### 4. Start the backend

```bash
node server.js
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the localhost URL displayed in your terminal.

## Project Status

Core task management features implemented and tested successfully.
## Live Demo

[Student Task Manager – Live Application](https://student-task-manager-black.vercel.app/)

## GitHub Repository

[View Source Code on GitHub](https://github.com/shainiguduru239-star/student-task-manager)

## Architecture

The application follows a simple MERN architecture:

1. **React frontend:** Displays the user interface and handles task interactions.
2. **Express backend:** Provides REST APIs for task management.
3. **MongoDB database:** Stores task information.
4. **Mongoose:** Connects the backend to MongoDB and manages the task schema.

The frontend communicates with the backend using HTTP requests and JSON responses.


## AI Development Experience – Code0

Code0 was used as an AI development assistant during the development and review of this project. It helped analyse the application, identify potential issues, and suggest improvements. All suggestions were reviewed against the existing code.

### Activity 1: Project Architecture Analysis

**Task:** Explored the overall project architecture.

**How Code0 helped:**
- Identified the frontend and backend folder structures.
- Explained communication between React, Express, and MongoDB.
- Traced the task management workflow.

**Independent verification:** Reviewed App.jsx, server.js, taskRoutes.js, taskController.js, and Task.js.

**Outcome:** Understood the application architecture and data flow. No files were modified during this review.

### Activity 2: Backend Code Review

**Task:** Reviewed backend validation, CRUD operations, MongoDB integration, and error handling.

**How Code0 helped:**
- Analysed API validation and CRUD operations.
- Identified possible security and maintainability improvements.
- Suggested better error handling and update-field validation.

**Independent verification:** Reviewed the existing backend routes, controllers, database configuration, and model.

**Outcome:** Identified potential backend improvements and gained a better understanding of Express APIs. No files were modified during this review.

### Activity 3: Testing and Debugging Analysis

**Task:** Analysed the application's testing readiness and possible edge cases.

**How Code0 helped:**
- Reviewed task creation, listing, editing, deletion, and completion.
- Identified missing validation and error-handling cases.
- Suggested manual testing scenarios for API and database failures.

**Independent verification:** Checked the frontend API calls, backend routes, controllers, and task model.

**Outcome:** Prepared a structured manual testing checklist and identified areas for improvement. No files were modified during this review.

### Activity 4: Frontend Code Review

**Task:** Reviewed the React frontend implementation.

**How Code0 helped:**
- Analysed component structure and state management.
- Reviewed Fetch API integration.
- Identified potential form validation and loading-state issues.
- Suggested improvements for responsiveness, accessibility, and maintainability.

**Independent verification:** Reviewed App.jsx, App.css, and index.css.

**Outcome:** Improved understanding of React state management, API integration, and frontend design. No files were modified during this review.

### Activity 5: Deployment and Configuration Review

**Task:** Reviewed the application's deployment and production configuration.

**How Code0 helped:**
- Analysed Vercel frontend and Render backend deployment.
- Reviewed API connectivity and MongoDB Atlas configuration.
- Identified possible environment variable and CORS improvements.
- Suggested health checks and better production error handling.

**Independent verification:** Checked the deployed application and backend URLs and reviewed the deployment configuration without exposing credentials.

**Outcome:** Gained a better understanding of MERN application deployment and production reliability. No files were modified during this review.


