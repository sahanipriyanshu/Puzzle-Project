# 🚢 Logic Looper Deployment Guide

This document provides instructions for deploying the Logic Looper MERN stack project to production environments.

## 📋 Prerequisites
- Node.js (v18+)
- A production database (MongoDB Atlas is highly recommended).

## 🗄️ Database Setup
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Grab your connection string.
3. Replace `<password>` with your database user's password.

## 🚀 Deployment on Railway (Recommended)

Railway will automatically detect the project because we have configured the root `package.json` with a `postinstall` script and provided a `railway.json` file. This means 0-config deployments!

1. Go to [Railway.app](https://railway.app/).
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Select your `logic-looper` repository.
4. Go to the project **Variables** tab in Railway and add:
   - `MONGODB_URI`: Your MongoDB connection string.
   - `SECRET_KEY`: A strong random string for generating deterministic Puzzle of the Day challenges securely (e.g., `MY_SUPER_SECRET_KEY_123`).
5. Wait for the build and deployment to finish. Railway will run the frontend build and start the Express server automatically.
6. Generate a domain in the **Settings -> Domain** section on Railway.

## 🔒 Security Best Practices
1. **CORS**: Update the `cors()` middleware in `backend/index.js` to restrict origins to your specific production domain if needed. By default, it allows all origins.
2. **HTTPS**: Railway provides an automatic SSL certificate. No further action is required for basic SSL.
