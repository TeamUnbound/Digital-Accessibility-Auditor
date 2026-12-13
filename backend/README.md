# Digital Accessibility Auditor - Backend

## Overview
Backend service for the Digital Accessibility Auditor project.
It is built using Node.js and Express.js.

## Technologies Used
- Node.js
- Express.js
- CORS
- dotenv

## Setup Instructions

1. Clone the repository.
2. Navigate to the backend folder:
   cd backend

3. Install dependencies:
   npm install

4. Start the development server:
   npm run dev

## Health Check API

Endpoint: GET /api/health

URL: http://localhost:3000/api/health

Response:
{
  "success": true,
  "message": "Server is running successfully"
}
