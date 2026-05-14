# Notes App

A full-stack notes application with React frontend (Firebase auth) and Node.js + PostgreSQL backend.

## Structure

```
notes-app-project/
├── frontend/   # React 18 + Firebase + Bootstrap 5
└── backend/    # Node.js + Express + PostgreSQL
```

## Features

- Google Sign-In via Firebase Authentication
- Create, view, and delete personal notes
- Notes scoped per logged-in user
- RESTful API with PostgreSQL persistence
- IST timezone support via moment-timezone
- SweetAlert2 notifications

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Firebase, Bootstrap 5, jQuery, SweetAlert2 |
| Backend | Node.js, Express.js, PostgreSQL, CORS, moment-timezone |

## Getting Started

### Backend

```bash
cd backend
npm install
```

Create `.env`:
```env
DATABASE_URL=your_postgresql_connection_string
PORT=5000
```

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
```

Create `.env`:
```env
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_API_URL=http://localhost:5000
```

```bash
npm start
```

## License

MIT
