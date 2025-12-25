# Registration Application

A full-stack web application designed to handle user registration and authentication flows. This project leverages a modern frontend built with React and Vite, backed by a robust ASP.NET Core Web API. The core idea of this application is to serve as a starting point to assist developers in building integrated web applications.

## 📂 Project Structure

```text
RegistrationApplication/
│
├── frontend/     # React + Vite (TypeScript) application
└── backend/      # ASP.NET Core 8 Web API project
```

## 🛠 Tech Stack

### Frontend
Located in: `frontend/`

- **Framework:** React
- **Build Tool:** Vite (for lightning-fast development)
- **Language:** TypeScript
- **Key Features:**
  - Registration form UI
  - Client-side input validation
  - API integration

### Backend
Located in: `backend/`

- **Framework:** ASP.NET Core 8 Web API
- **Database:** SQLite (Lightweight, excellent for development)
- **ORM:** Entity Framework Core
- **Key Features:**
  - RESTful API Endpoints
  - User Registration & Login logic
  - Server-side Validation
  - JWT (JSON Web Token) Authentication

## 🚀 Getting Started

### Prerequisites
- Node.js & npm
- .NET 8 SDK

### Running the Application

#### 1. Backend Setup
Navigate to the backend directory and run the API:

```bash
cd backend
dotnet restore
dotnet run
```

#### 2. Frontend Setup
Open a new terminal, navigate to the frontend directory, install dependencies, and start the dev server:

```bash
cd frontend
npm install
npm run dev
```

The frontend will typically be available at `http://localhost:5173` (or the port specified by Vite).
