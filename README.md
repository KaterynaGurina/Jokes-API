# Joke API

A RESTful API for managing jokes with full CRUD operations.

## Features
- Get random jokes
- Filter jokes by type
- Full CRUD operations (Create, Read, Update, Delete)
- Input validation
- Error handling
- Admin authentication for bulk operations

## Endpoints

### GET /random
Returns a random joke

### GET /jokes/:id
Returns a specific joke by ID

### GET /filter?type={type}
Returns all jokes of specified type

### POST /jokes
Creates a new joke
Body: { jokeText: string, jokeType: string }

### PUT /jokes/:id
Replaces entire joke
Body: { jokeText: string, jokeType: string }

### PATCH /jokes/:id
Partially updates joke
Body: { jokeText?: string, jokeType?: string }

### DELETE /jokes/:id
Deletes specific joke

### DELETE /all?key={masterKey}
Deletes all jokes (requires admin key)

## Technologies
- Node.js
- Express.js
- RESTful architecture

## Installation
```bash
npm install
npm start
```