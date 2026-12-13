# SmartCare – Smart Healthcare Appointment & Medical Record Management

This project preserves the supplied React interface and includes a separate Express/MongoDB API backend.

## Requirements
- Node.js 18 or newer
- MongoDB Atlas or MongoDB Community

## Setup
1. Install frontend dependencies: `npm install`
2. Install backend dependencies: `npm --prefix server install`
3. Configure `server/.env` using `.env.example`.
4. Set your MongoDB connection string and private JWT and admin credentials.
5. Start the frontend: `npm run dev`
6. Start the backend: `npm run server`

## Technologies
- React
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Tailwind CSS

## Features
- Patient, doctor and admin portals
- Appointment management
- Medical records
- Prescription management
- Authentication and authorization
- Admin doctor verification

## Important
This is an educational project, not a production-ready system for real patient data. Never commit `.env` files or expose credentials.