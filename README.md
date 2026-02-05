# MERN Stack CRUD Application (Premium UI)

A modern, responsive CRUD application built with MongoDB, Express, React, and Node.js.

## Features
- **Create**: Add new items with image, price, and description.
- **Read**: View items in a responsive grid layout with glassmorphism effects.
- **Update**: Edit existing items in a modal.
- **Delete**: Remove items with confirmation.
- **Premium UI**: Glassmorphism, CSS animations, and gradients (No UI libraries, just pure CSS + Lucide Icons).

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)

## Getting Started

### 1. Setup Backend
```bash
cd server
npm install
# Ensure MongoDB is running
npm start
```
Server runs on `http://localhost:5000`.

### 2. Setup Frontend
```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:5173`.

## Folder Structure
- `server/` - Backend Logic
  - `models/` - Mongoose Schemas
  - `routes/` - API Endpoints
  - `server.js` - Entry Point
- `client/` - Frontend Logic
  - `src/App.jsx` - Main Component
  - `src/index.css` - Global Styles (Glassmorphism)

## Technologies
- **Frontend**: Vite, React, Axios, Lucide React
- **Backend**: Node.js, Express, Mongoose, Cors
- **Database**: MongoDB
