# SkillNexis To-Do API

A REST API built with Express and MongoDB. It supports user registration and login, JWT-protected profiles, and to-do items associated with the authenticated user.

## Requirements

- Node.js
- MongoDB

## Setup

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Create `.env` from the example:

   ```powershell
   Copy-Item .example.env .env
   ```

3. Configure the values in `.env`:

   ```dotenv
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/todoapp
   JWT_SECRET=replace-with-a-long-random-secret
   ```

   Replace the sample `JWT_SECRET` with a cryptographically random value of at least 32 bytes. You can generate one with:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   Keep the value private and do not commit `.env`. Rotating the secret invalidates previously issued tokens.

4. Start MongoDB, then run the API:

   ```powershell
   npm run dev
   ```

   For production-style startup, use `npm start`.

The API listens on port `5000` by default, or on the port configured by `PORT`.

## Authentication

Register or log in using the user endpoints below. Login returns a JWT. Include it on profile and to-do requests using:

```http
Authorization: Bearer <token>
```

Every to-do endpoint requires authentication. The API uses the user ID in the verified token to associate new to-dos with that user and restrict list, update, and delete operations to that user's records. Do not send an owner ID in the request body.

## API

Base URL: `http://localhost:5000`

### Users

| Method | Path | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/api/users/register` | No | Register a user |
| `POST` | `/api/users/login` | No | Log in and receive a JWT |
| `GET` | `/api/users/profile` | Bearer token | Get the authenticated user's profile |

Register request:

```json
{
  "username": "alex",
  "email": "alex@example.com",
  "password": "choose-a-strong-password"
}
```

Login request:

```json
{
  "email": "alex@example.com",
  "password": "choose-a-strong-password"
}
```

The login response contains `data.token`; use that value as the Bearer token.

### To-dos

All to-do endpoints require a Bearer token.

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/todos/addtodo` | Create a to-do for the authenticated user |
| `GET` | `/api/todos/gettodos` | List the authenticated user's to-dos |
| `PUT` | `/api/todos/updatetodo/:id` | Update a to-do's title and/or description |
| `PATCH` | `/api/todos/updatetodo/:id` | Change a to-do's completion state |
| `DELETE` | `/api/todos/deletetodo/:id` | Delete one of the authenticated user's to-dos |

Create request:

```json
{
  "title": "Finish the API",
  "description": "Review the endpoints"
}
```

Completion-state request:

```json
{
  "completed": true
}
```

To-do documents contain `title`, optional `description`, `completed` (boolean, defaults to `false`), and an `owner` reference assigned by the API.

Successful responses use this envelope:

```json
{
  "success": true,
  "message": "Todo added successfully.",
  "data": {}
}
```

Error responses use `success: false` and a user-facing `message`. Login returns its token under `data.token`; the actual Todo document remains under `data`, separate from the success message.

## Project structure

```text
config/         MongoDB connection
controllers/    User and to-do request handlers
middleware/     JWT authentication
model/          Mongoose schemas
routes/         Express API routes
server.js       Application entry point
```
