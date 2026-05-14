# Notes Frontend

A React notes web app with Firebase Google authentication, Bootstrap 5 UI, and real-time CRUD operations backed by a REST API.

## Features

- Google Sign-In via Firebase Authentication
- Create, view, and delete personal notes
- Notes are scoped per logged-in user
- Sweetalert2 notifications for user feedback
- Deployed to GitHub Pages

## Tech Stack

- **Framework:** React 18
- **Auth:** Firebase (Google Auth)
- **UI:** Bootstrap 5, jQuery
- **Notifications:** SweetAlert2
- **Deployment:** GitHub Pages (`gh-pages`)

## Getting Started

### Prerequisites

- Node.js >= 14
- Firebase project with Google Auth enabled

### Installation

```bash
git clone https://github.com/amanshakya2001/notes-frontend-project.git
cd notes-frontend-project
npm install
```

### Environment Variables

Create a `.env` file with your Firebase config:

```env
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_API_URL=your_backend_url
```

### Running

```bash
npm start
```

### Build & Deploy

```bash
npm run deploy
```

## License

MIT
