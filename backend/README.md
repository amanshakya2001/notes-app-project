# Notes Backend

RESTful API backend for a notes application built with Node.js, Express, and PostgreSQL, with IST timezone support.

## Features

- Fetch all notes for a user
- Create a new note with timestamp in IST
- Delete a note by ID
- CORS configured for deployed frontend

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Libraries:** `moment-timezone`, `cors`, `pg`
- **Dev:** Nodemon

## Getting Started

### Prerequisites

- Node.js >= 14
- PostgreSQL database

### Installation

```bash
git clone https://github.com/amanshakya2001/notes-backend-project.git
cd notes-backend-project
npm install
```

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL=your_postgresql_connection_string
PORT=5000
```

### Running

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/notes` | Fetch all notes |
| POST | `/notes` | Create a new note |
| DELETE | `/notes/:id` | Delete a note |

## License

MIT
