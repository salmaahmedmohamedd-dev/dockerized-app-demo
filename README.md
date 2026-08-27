# dockerized-app-demo

A minimal Express.js + MongoDB starter template, fully containerized with Docker Compose. Includes a working demo UI (fetch a backend message, save/retrieve a user profile) plus Mongo Express for easy database inspection during development.

## What it does

The frontend (`public/index.html`) is a simple demo page with three parts:
- **Get Message** — a button that fetches a sample JSON message from the Express backend (`/api/message`) and displays it
- **Update Profile** — a form to submit a user ID, name, and email
- **Get Profile** — a button to retrieve a previously saved profile

This demonstrates a full request/response loop between a static frontend, an Express API, and MongoDB.

## Stack

- **Backend:** Node.js + Express
- **Database:** MongoDB
- **DB Admin UI:** Mongo Express
- **Containerization:** Docker + Docker Compose

## Project structure
.
├── app/
│ ├── server.js # Express entry point
│ ├── public/
│ │ ├── index.html # Demo UI
│ │ ├── style.css
│ │ └── script.js
│ └── package.json
├── Dockerfile
├── docker-compose.yml
└── .env # Environment variables (not committed)

## Getting started

### 1. Clone the repo
```bash
git clone https://github.com/salmaahmedmohammed-dev/dockerized-app-demo.git
cd dockerized-app-demo
```

### 2. Create your `.env` file
MONGO_USER=admin
MONGO_PASSWORD=your_password_here
MONGO_URL=mongodb://admin:your_password_here@mongodb:27017


### 3. Run with Docker Compose
```bash
docker-compose up
```

This spins up three containers:

| Service | Description | Port |
|---|---|---|
| `app` | Express server | `3000` |
| `mongodb` | MongoDB database | `27017` |
| `mongo-express` | Web-based MongoDB admin UI | `8081` |

### 4. Open in browser
- App: http://localhost:3000
- DB admin (Mongo Express): http://localhost:8081

## API

| Route | Method | Description |
|---|---|---|
| `/` | GET | Serves the demo UI |
| `/api/message` | GET | Returns a sample JSON message |
| `/get-profile` | GET | Fetches the saved user profile (currently hardcoded to `userid: 1`) |
| `/update-profile` | POST | Saves or updates a user profile (upsert) |
| `/profile-picture` | GET | Returns a profile image file |

## Notes

This started as a boilerplate and now includes a working demo UI for testing the Express + MongoDB connection end-to-end. It's meant as a learning/reference project rather than a production app.

## License

MIT
