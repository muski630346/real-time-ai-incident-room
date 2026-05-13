# Real-Time AI Incident Room

A full-stack real-time incident management platform with live collaboration, AI-powered incident summaries, and status tracking.

---

# Features

## Incident Dashboard
- View all incidents
- Priority badges
- Status tracking
- Latest updates
- Created & updated timestamps

---

## Incident Management
- Create incidents
- Add live incident updates
- Change incident status
- Track incident history

---

## Real-Time Collaboration
- Socket.IO powered live updates
- Multi-tab realtime synchronization
- No page refresh required

---

## AI Incident Summary
- Generate AI-powered summaries
- Groq API integration
- Fallback summary support
- AI summary card UI

---

## User Experience
- Inline validation
- Loading states
- Empty states
- Inline success/error messages
- Responsive UI
- Dark modern interface

---

# Tech Stack

## Frontend
- React (Vite)
- Tailwind CSS
- Axios
- Socket.IO Client
- React Router DOM

---

## Backend
- Node.js
- Express.js
- Socket.IO
- Groq SDK

---

## Database
- SQLite

---

# Project Structure

## Backend

```bash
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── sockets/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── package.json
└── .env
Frontend
frontend/
│
├── src/
│   ├── api/
│   ├── components/
│   ├── pages/
│   ├── socket/
│   ├── layouts/
│   └── App.jsx
Installation
1. Clone Repository
git clone <your_repo_link>
Backend Setup
Navigate to backend
cd backend
Install dependencies
npm install
Create .env

Create a .env file inside backend:

PORT=5000

GROQ_API_KEY=your_groq_api_key_here
Run backend
npm run dev

Expected:

Connected to SQLite database
Server running on port 5000
Frontend Setup
Navigate to frontend
cd frontend
Install dependencies
npm install
Run frontend
npm run dev

Expected:

Local: http://localhost:5173
Demo Workflow
1. Create Incident
Enter title
Description
Priority
Reporter name
2. Open Incident Details
Click incident card
View incident details
Change status
3. Add Real-Time Updates
Open same incident in two tabs
Add update in one tab
Updates appear instantly in second tab
4. Generate AI Summary
Add multiple incident updates
Click:
Generate AI Summary
AI-generated incident summary appears
Status Workflow

Supported statuses:

Open
Investigating
Resolved
AI Feature

AI summaries are generated using:

Groq API
Llama 3 model

Fallback summaries are automatically used if AI generation fails.

Database Models
Incident
title
description
priority
status
reporter_name
created_at
updated_at
IncidentUpdate
incident_id
message
author_name
created_at
AIResult
incident_id
type
result_text
created_at
Realtime Architecture

Socket.IO is used for:

live incident updates
multi-user synchronization
realtime collaboration
Future Improvements
Authentication
Role-based access
Notifications
Incident filtering
Search functionality
Deployment support