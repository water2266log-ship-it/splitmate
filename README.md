# SplitMate

An expense splitter for flatmates: record shared costs and see who pays whom.

## Features

- Create groups
- Add, edit and delete expenses
- Equal split with settlement suggestions
- Input validation and error messages

## Technologies

MongoDB (Mongoose), Express, React (Vite), Node.js

## Architecture

React client -> REST API (/api/groups) -> MongoDB.
Expenses are stored inside their group. Money is stored as whole paisa.

## Setup and run

Needs Node.js 22+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env    # set MONGO_URI
    npm run dev

In a second terminal:

    cd client
    npm install
    npm run dev

Open http://localhost:5173. Run tests with `npm test` inside `server`.

## API

- GET, POST /api/groups
- GET /api/groups/:id
- POST /api/groups/:id/expenses
- PUT, DELETE /api/groups/:id/expenses/:expenseId

## Screenshots

![SplitMate main screen](screenshot.png)

![SplitMate second view](screenshot-2.png)

## AI development experience

I used Claude to generate the starting code and guide setup, and Code0 (with GitHub Copilot) for these tasks.

### Code0 tasks

1. **Understanding the app.** Code0 traced an expense from React to MongoDB. I checked index.js and found that mongoose.connect() runs once at startup, not for each request.
2. **Edit expense.** Code0 added a PUT route and Edit controls. I tested editing in the browser.
3. **Tests.** Code0 added tests for three people. npm test passed all 5 tests.

## Known limitations

- No login, so anyone with access can see all groups
- Equal splits only
- Group members cannot be changed
- API routes have no automated tests

## Problem and users

Flatmates lose track of who paid for shared costs. Users create a group, record expenses and see who pays whom.

## Manual testing

- One-member group: rejected
- Add, edit, delete: worked
- Negative amount and empty description: rejected
- Data stays after refresh
- Server stopped: error shown

## Bugs fixed

- Edit and Delete buttons were misaligned. Code0 changed the CSS and I checked it in the browser.

## Code0 task 4: Debugging

I asked Code0 to fix the button alignment. I verified it in the browser. Outcome: the buttons line up.
