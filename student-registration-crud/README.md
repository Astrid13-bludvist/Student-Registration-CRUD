# Student Registration CRUD

This repository contains a full-stack Student Registration CRUD application using Node.js, Express, MongoDB, and React.

## Project Structure

- backend/: Express API server with Mongoose models
- frontend/: React application (Create React App)

## Prerequisites

- Node.js >= 18
- npm or yarn
- MongoDB running locally or a MongoDB Atlas URI

## Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Copy the `.env.example` to `.env` and update the `MONGODB_URI` if needed:

```bash
cp .env.example .env
```

4. Start the server:

```bash
npm run dev
```

The backend server will start on `http://localhost:5000` by default.

## Frontend Setup

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the React dev server:

```bash
npm start
```

The frontend will start on `http://localhost:3000` and proxy API requests to the backend.

## Using the App

- Open `http://localhost:3000` to access the UI.
- Add, update, view, and delete students through the UI.

## Deploying

- Backend can be deployed to platforms like Render, Heroku, or Railway.
- Frontend can be deployed to Netlify, Vercel, or GitHub Pages.

## License

MIT
