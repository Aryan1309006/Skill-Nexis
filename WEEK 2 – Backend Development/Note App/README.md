# SkillNexis Notes API

A REST API built with Express and MongoDB. Users can register and log in, then create and manage private notes using JWT-protected endpoints.

## Requirements and setup

- Node.js and npm
- MongoDB (local or hosted)

From this directory, install dependencies and configure the environment:

```powershell
npm install
Copy-Item .example.env .env
```

Set `MONGO_URI` to your MongoDB connection string and replace `JWT_SECRET` with a private random secret of at least 32 bytes. You can generate one with:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Do not commit `.env`. Start MongoDB, then launch the API:

```powershell
npm run dev
```

Use `npm start` for a normal start. The API listens on port `5000` by default, or the value of `PORT`. The server begins listening only after connecting to MongoDB.

## API conventions

Base URL: `http://localhost:5000`

Successful responses have `success: true`, a message, and a `data` value. Errors have `success: false` and a user-facing `message`; validation errors can also include `details`.

### User endpoints

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/users/register` | No | Register a user |
| `POST` | `/api/users/login` | No | Log in and receive a JWT |
| `GET` | `/api/users/profile` | Bearer token | Get the authenticated user's profile |

Register body:

```json
{
  "username": "alex",
  "email": "alex@example.com",
  "password": "choose-a-strong-password"
}
```

Login body:

```json
{
  "email": "alex@example.com",
  "password": "choose-a-strong-password"
}
```

The login response includes the token at `data.token`.

### Notes endpoints

Every Notes endpoint requires `Authorization: Bearer <token>`.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/notes/addnote` | Create a note |
| `GET` | `/api/notes/getnotes` | List the authenticated user's notes |
| `GET` | `/api/notes/getnote/:id` | Get one of the user's notes |
| `PUT` | `/api/notes/updatenote/:id` | Replace a note's title and content |
| `DELETE` | `/api/notes/deletenote/:id` | Delete one of the user's notes |

Create body:

```json
{
  "title": "Learning Node.js",
  "content": "Today I learned Express routing, middleware and MongoDB."
}
```

Update body (both fields are required):

```json
{
  "title": "Learning Backend Development",
  "content": "Today I learned JWT authentication and CRUD operations."
}
```

The API assigns the owner from the verified JWT; a client-supplied `owner` value is ignored. Note documents contain `title`, `content`, `owner`, `createdAt`, and `updatedAt`. Titles are trimmed. Both title and content must be non-empty strings.

Invalid note IDs return `400`; missing notes and notes owned by another user both return `404`; missing or invalid JWTs return `401`. Database and other unexpected errors return `500`.

## Thunder Client test guide

In VS Code, create these requests in Thunder Client. Replace `{{baseUrl}}` with `http://localhost:5000`, `{{token}}` with the token from login, and `{{noteId}}` with the `_id` from a created note. For JSON requests, choose **Body → JSON** and set `Content-Type: application/json`.

### 1. Register User

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/users/register`
- **Headers:** `Content-Type: application/json`
- **Body:**

```json
{
  "username": "alex",
  "email": "alex@example.com",
  "password": "choose-a-strong-password"
}
```

- **Expected status:** `201 Created`
- **Expected response:** `{"success":true,"message":"User registered successfully.","data":null}`

### 2. Login User

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/users/login`
- **Headers:** `Content-Type: application/json`
- **Body:**

```json
{
  "email": "alex@example.com",
  "password": "choose-a-strong-password"
}
```

- **Expected status:** `200 OK`
- **Expected response:** `success: true`; `data.token` contains the JWT and `data.tokenType` is `"Bearer"`.

### 3. Copy JWT token

Copy the `data.token` string from the login response. For each request below, set:

```http
Authorization: Bearer <paste-token-here>
```

### 4. Create Note

- **Method:** `POST`
- **URL:** `http://localhost:5000/api/notes/addnote`
- **Headers:** `Authorization: Bearer {{token}}`; `Content-Type: application/json`
- **Body:**

```json
{
  "title": "Learning Node.js",
  "content": "Today I learned Express routing, middleware and MongoDB."
}
```

- **Expected status:** `201 Created`
- **Expected response:** `success: true` and `data` contains the new note, including `_id`, `title`, `content`, `owner`, `createdAt`, and `updatedAt`. Save `data._id` as `{{noteId}}`.

### 5. Get All Notes

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/notes/getnotes`
- **Headers:** `Authorization: Bearer {{token}}`
- **Body:** None
- **Expected status:** `200 OK`
- **Expected response:** `success: true`; `data` is an array containing only this user's notes (possibly an empty array).

### 6. Get Single Note

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/notes/getnote/{{noteId}}`
- **Headers:** `Authorization: Bearer {{token}}`
- **Body:** None
- **Expected status:** `200 OK`
- **Expected response:** `success: true`; `data` contains the matching note.

### 7. Update Note

- **Method:** `PUT`
- **URL:** `http://localhost:5000/api/notes/updatenote/{{noteId}}`
- **Headers:** `Authorization: Bearer {{token}}`; `Content-Type: application/json`
- **Body:**

```json
{
  "title": "Learning Backend Development",
  "content": "Today I learned JWT authentication and CRUD operations."
}
```

- **Expected status:** `200 OK`
- **Expected response:** `success: true`; `data` contains the updated title and content. `updatedAt` is refreshed.

### 8. Delete Note

- **Method:** `DELETE`
- **URL:** `http://localhost:5000/api/notes/deletenote/{{noteId}}`
- **Headers:** `Authorization: Bearer {{token}}`
- **Body:** None
- **Expected status:** `200 OK`
- **Expected response:** `{"success":true,"message":"Note deleted successfully.","data":{"id":"<noteId>"}}`

### 9. Test a protected route without a token

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/notes/getnotes`
- **Headers:** No `Authorization` header
- **Body:** None
- **Expected status:** `401 Unauthorized`
- **Expected response:** `success: false` with an authentication-required message.

### 10. Test accessing another user's note

Register and log in a second user. Use the second user's token to create a note, then try to fetch that note using the first user's token:

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/notes/getnote/{{secondUsersNoteId}}`
- **Headers:** `Authorization: Bearer {{firstUsersToken}}`
- **Body:** None
- **Expected status:** `404 Not Found`
- **Expected response:** `{"success":false,"message":"Note not found."}`

The same owner check applies to update and delete requests.

## CRUD verification checklist

- [ ] Register and log in without changing the existing user flow.
- [ ] Create a note and confirm the API sets `owner` from the JWT.
- [ ] List notes and confirm another user's notes are not included.
- [ ] Read a note with its ID.
- [ ] Update both the title and content.
- [ ] Delete the note and confirm it no longer appears in the list.
- [ ] Confirm missing title/content return `400`.
- [ ] Confirm malformed IDs return `400`.
- [ ] Confirm nonexistent and other-user note IDs return `404`.
- [ ] Confirm missing/invalid/expired tokens return `401`.

## Project structure

```text
config/
  db.js
controllers/
  note.controller.js
  user.controller.js
middleware/
  auth.middleware.js
model/
  note.model.js
  user.model.js
routes/
  note.routes.js
  user.routes.js
.env
.example.env
README.md
package.json
server.js
```
