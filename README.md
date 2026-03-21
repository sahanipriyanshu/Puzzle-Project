# 🧩 Logic Looper

Logic Looper is a premium daily brain puzzle application designed for consistent cognitive training. It features deterministic daily challenges, offline-first persistence, a global leaderboard, and seamless MERN stack backend synchronization.

![Demo](.gemini/antigravity/brain/2fd86ebf-66bd-437c-854f-42339801347a/logic_looper_demo_1774016090823.webp)

## 🚀 Key Features

- **Puzzle of the Day**: New challenges every day (Number Matrix, Pattern Match, Logical Sequence, & Word Scramble) generated from a deterministic seed.
- **Offline-First**: Powered by **IndexedDB**, the app works 100% offline with LZ-String compression for local storage.
- **Backend Sync**: Automatically syncs your scores and streaks to the cloud whenever you're online.
- **Global Leaderboard**: Compete globally, with an intelligent ranking system calculating average completion times and accuracy.
- **Activity Heatmap**: Track your progress with a GitHub-style 365-day activity grid.
- **Streak System**: Build and maintain your Puzzle of the Day streak to stay motivated.
- **Premium UX**: Smooth animations with **Framer Motion** and a responsive layout tailored for all devices.

## 🛠️ Tech Stack (MERN)

### Frontend (React)
- **React 18** + **Vite**
- **Redux Toolkit** (State Management)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **IndexedDB** (Local Persistence)
- **CryptoJS** (SHA-256 Seed Generation)

### Backend (Node.js & MongoDB)
- **Node.js** + **Express**
- **Mongoose / MongoDB Atlas**
- **bcryptjs** (Secure Password Hashing)

## 🏁 Getting Started

### 1. Installation
Clone the repository and install dependencies in both the root and server directories:

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### 2. Environment Variables
In the `server/` directory, create a `.env` file with your MongoDB connection string:

```env
MONGODB_URI="mongodb+srv://<USERNAME>:<PASSWORD>@<YOUR_CLUSTER>.mongodb.net/logic-looper?retryWrites=true&w=majority"
PORT=5000
```
> **Note:** Ensure your current IP is whitelisted under the MongoDB Atlas Network Access settings!

### 3. Running the App
Start both the frontend and backend servers concurrently:

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

The app will be available at `http://localhost:5173`.

## 🌐 Deployment Guide

### Frontend Deployment (Static Hosting)
The frontend is a Vite application. To deploy to Vercel, Netlify, or GitHub Pages:
1.  Run `npm run build`.
2.  The `dist` folder contains the static assets.
3.  Ensure your environments are configured to point to your hosted backend API URL.

### Backend Deployment (Node.js)
To deploy the Express server (e.g., to Render, Railway, or a VPS):
1.  **Environment Variables**: Set `MONGODB_URI` and `PORT`.
2.  **Start Command**: `npm start` (runs `node index.js`).

### Full-Stack (Single Server)
If you want to host both on one server:
1.  Build the frontend: `cd frontend && npm run build`.
2.  The server in `backend/index.js` is already configured to serve `../frontend/dist/index.html` for any non-API routes.
3.  Deploy the `logic-looper` folder, ensuring both `backend/` and `frontend/dist/` are uploaded.
4.  Start with `npm start` from the root.

## 🧪 Testing
The project includes a comprehensive suite of unit tests for the puzzle engines, score systems, and date utilities.

```bash
npm test
```
*Current status: 41/41 tests passing.*

## 🧹 Maintenance & Diagnostics
- **Reset Board**: If you encounter local data corruption, use the "Reset Board" button on the game page.
- **Clear Conflicts**: Use the 🧹 helper to clear incorrect entries while preserving fixed clues.

---
Created with ❤️ by Antigravity.
