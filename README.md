# Simple Notes Manager - Backend

Overview
- Express.js backend providing CRUD REST endpoints for notes.
- Runs on port 3001 by default.
- CORS enabled. Swagger docs available at /docs once server is running.

Getting Started
- Install dependencies: npm install
- Start in dev: npm run dev
- Start in prod: npm start
- Visit docs: http://localhost:3001/docs

Endpoints
- POST /notes
  - Body: { "title": "string", "content": "string" }
  - 201 Created -> { status: "success", data: { id, title, content, createdAt, updatedAt } }
  - 400 Bad Request on validation errors.

- GET /notes
  - 200 OK -> { status: "success", data: [ ...notes ] }

- GET /notes/:id
  - 200 OK -> { status: "success", data: { ...note } }
  - 400 Bad Request if id invalid, 404 Not Found if missing.

- PUT /notes/:id
  - Body: { "title": "string?", "content": "string?" } (at least one required)
  - 200 OK -> { status: "success", data: { ...updated } }
  - 400 Bad Request on validation errors, 404 Not Found if missing.

- DELETE /notes/:id
  - 204 No Content on success
  - 400 Bad Request if id invalid, 404 Not Found if missing.

Notes
- Data is stored in a local JSON file at notes_backend/data/notes.json for simple persistence.
- Consistent JSON response structure and error handling are provided.

Reviewed & Approved by Engineering.