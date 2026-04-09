# Gadget Maniacs 2K26 Tech Fest

A modern, dark-themed web application for college tech fest event registration and management.

## Project Structure

```
gadget-o-meniac/
|
|- frontend/          # React frontend application
|  |- src/
|  |  |- components/  # Reusable React components
|  |  |- pages/       # Page components
|  |  |- types/       # TypeScript type definitions
|  |  |- App.tsx      # Main App component
|  |  |- index.css    # Global styles with TailwindCSS
|  |- public/         # Static assets
|  |- package.json    # Frontend dependencies
|
|- backend/           # Express.js backend API
|  |- server.js       # Main server file
|  |- package.json    # Backend dependencies
|
|- .gitignore         # Git ignore rules
|- README.md          # Project documentation
```

## Features

- **Home Page**: Digital countdown timer, event overview, and navigation
- **Events Page**: Interactive event cards with registration and rules
- **Professional Dark Theme**: Navy gradient background with glass-like cards
- **Responsive Design**: Mobile-friendly layout
- **TypeScript**: Type-safe development
- **TailwindCSS**: Modern utility-first styling

## Getting Started

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will run on [http://localhost:3000](http://localhost:3000)

### Backend Setup

```bash
cd backend
npm install
npm start
```

The backend API will run on [http://localhost:5000](http://localhost:5000)

## Available Scripts

### Frontend (in `/frontend` directory)

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Backend (in `/backend` directory)

- `npm start` - Run production server
- `npm run dev` - Run development server with nodemon
- `npm test` - Run tests

## API Endpoints

- `GET /api/events` - Get all events
- `POST /api/register` - Register for an event
- `GET /` - Health check

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- React Router for navigation
- TailwindCSS for styling
- Create React App

**Backend:**
- Node.js with Express
- CORS for cross-origin requests
- dotenv for environment variables

## Design System

- **Primary Colors**: Navy (#0F172A), Dark Slate (#1E293B)
- **Accent Colors**: Muted Blue (#3B82F6), Darker Blue (#2563EB)
- **Text Colors**: Off-white (#E2E8F0), Muted Gray (#94A3B8)
- **Typography**: Inter font family
- **Components**: Glass-like cards with subtle shadows and hover effects
