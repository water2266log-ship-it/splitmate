# SplitMate
An expense splitter for flatmates: record shared costs and see who pays whom.

## Features
Create groups, add and delete expenses, equal split, settlement suggestions, validation and error messages.

## Technologies
MongoDB (Mongoose), Express, React (Vite), Node.js

## Architecture
React client -> REST API (/api/groups) -> MongoDB. Expenses are embedded in their group. Money is stored as whole paisa.

## Setup and run
Needs Node 18.18+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env   # set MONGO_URI
    npm run dev
    cd ../client && npm install && npm run dev        # second terminal

Open http://localhost:5173. Tests: `cd server && npm test`.

## API
GET/POST /api/groups, GET /api/groups/:id, POST /api/groups/:id/expenses, DELETE /api/groups/:id/expenses/:expenseId

## Screenshots
TODO

## AI development experience
TODO: tools used and what for.

### Code0 tasks (3–5)
TODO: for each, what I asked, how it helped, what I verified, outcome.

## Known limitations
No login (anyone with access can see all groups), equal splits only, members cannot be changed, no editing of expenses.
