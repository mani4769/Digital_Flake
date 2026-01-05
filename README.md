# Digitalflake Admin Panel

Full-stack admin panel with React + Node.js + MongoDB + Cloudinary for managing Categories, Subcategories & Products.

## Quick Setup

### Backend (Server)
```bash
cd server
npm install
npm run dev
```
> Runs on http://localhost:5000

### Frontend (Client)
```bash
cd client
npm install
npm start
```
> Runs on http://localhost:3000

## Environment Variables (server/.env)
```
MONGODB_URI=mongodb://localhost:27017//your_name
JWT_SECRET=your_secret_key
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB
- **Image Storage:** Cloudinary
- **Auth:** JWT + Bcrypt
