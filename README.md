# 🧩 Logic Looper

Logic Looper is a premium daily brain puzzle application designed for consistent cognitive training. It features deterministic daily challenges, offline-first persistence, and seamless backend synchronization.

![Demo](.gemini/antigravity/brain/2fd86ebf-66bd-437c-854f-42339801347a/logic_looper_demo_1774016090823.webp)

## 🚀 Key Features

- **Daily Puzzles**: New challenges every day (Number Matrix & Pattern Match) generated from a deterministic seed.
- **Offline-First**: Powered by **IndexedDB**, the app works 100% offline with LZ-String compression for local storage.
- **Backend Sync**: Automatically syncs your scores and streaks to a Node.js/Express server whenever you're online.
- **Activity Heatmap**: Track your progress with a GitHub-style 365-day activity grid.
- **Streak System**: Build and maintain your daily puzzle streak to stay motivated.
- **Premium UX**: Smooth animations with **Framer Motion** and a responsive layout tailored for all devices.

## 🛠️ Tech Stack

### Frontend
- **React 18** + **Vite**
- **Redux Toolkit** (State Management)
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **IndexedDB** (Local Persistence)
- **CryptoJS** (SHA-256 Seed Generation)

### Backend
- **Node.js** + **Express**
- **Prisma ORM**
- **SQLite** (Development Database)

## 🏁 Getting Started

### 1. Installation
Clone the repository and install dependencies in both the root and server directories:

```bash
# Root (Frontend)
npm install

# Server (Backend)
cd server
npm install
```

### 2. Database Setup
Initialize the SQLite database using Prisma:

```bash
cd server
npx prisma migrate dev --name init
```

### 3. Running the App
Start both the frontend and backend servers concurrently:

```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd server
npm run dev
```

The app will be available at `http://localhost:5173`.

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
