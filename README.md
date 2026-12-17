# Student Task Manager
## Live Demo

[Click here to view Student Task Manager](https://student-task-manager-black.vercel.app/)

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
