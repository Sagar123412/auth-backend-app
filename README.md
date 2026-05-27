# Auth App (NestJS + TypeORM + MySQL + JOSE JWT)

Backend assessment project implementing Auth and Users CRUD APIs using NestJS.

## Tech Stack

- NestJS
- TypeORM
- Swagger
- JWT using JOSE
- MySQL (Docker)
- TypeScript (strict mode)

## Project Structure

```text
src/
  app.module.ts
  main.ts
  auth/
    auth.module.ts
    auth.controller.ts
    auth.service.ts
    jwt-auth.guard.ts
    dto/
      login.dto.ts
    interfaces/
      jwt-payload.interface.ts
      request-with-user.interface.ts
      token-response.interface.ts
  users/
    users.module.ts
    users.controller.ts
    users.service.ts
    dto/
      create-user.dto.ts
      update-user.dto.ts
    entities/
      user.entity.ts
    interfaces/
      user-response.interface.ts
```

## Prerequisites

- Node.js 20+
- npm
- Docker Desktop

## Environment Setup

1. Copy environment example:

```powershell
Copy-Item .env.example .env
```

2. Default values in `.env.example`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=root
DB_NAME=auth_app
JWT_SECRET=super-secret-key
```

## Run MySQL (Docker)

Start MySQL container:

```bash
docker compose up -d
```

Stop MySQL container:

```bash
docker compose down
```

## Install and Run the API

Install dependencies:

```bash
npm install
```

Run in development mode:

```bash
npm run start:dev
```

Build the project:

```bash
npm run build
```

Run production build:

```bash
npm run start:prod
```

## Swagger Documentation

After starting the server:

- API Docs: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

## Database Table

`users` table fields:

- `id`
- `first_name`
- `last_name`
- `email`
- `password`
- `created_at`
- `modified_at`
- `deleted_at`

## API Endpoints

### Auth API

1. Login
- Method: `POST`
- URL: `/auth/login`
- Body:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

- Response:

```json
{
  "accessToken": "jwt_token_here"
}
```

2. Get Current User
- Method: `GET`
- URL: `/auth/me`
- Auth: `Bearer <token>`

### Users API

1. Create User
- Method: `POST`
- URL: `/users`
- Body:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

2. List Users
- Method: `GET`
- URL: `/users`
- Auth: `Bearer <token>`

3. Update User
- Method: `PATCH`
- URL: `/users/:id`
- Body (any optional field):

```json
{
  "firstName": "Johnny",
  "lastName": "Doe",
  "email": "johnny@example.com",
  "password": "new-password"
}
```

4. Soft Delete User
- Method: `DELETE`
- URL: `/users/:id/soft`

5. Hard Delete User
- Method: `DELETE`
- URL: `/users/:id/hard`

## How to Test Quickly (Swagger)

1. Create a user with `POST /users`.
2. Login with `POST /auth/login` and copy `accessToken`.
3. Click `Authorize` in Swagger and set:

```text
Bearer <accessToken>
```

4. Call protected endpoints:
- `GET /users`
- `GET /auth/me`

## Notes

- Password is stored as provided by assessment requirements.
- `deleted_at` is handled with TypeORM soft delete.
- TypeORM `synchronize` is enabled for local development.
