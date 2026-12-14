# User CRUD App

A small user-management app that demonstrates basic create, read, update, and delete operations using **Node.js, Express, MongoDB, Mongoose, EJS, and Tailwind CSS**.

## Features

- Create users with a name, email, and image URL
- View users as cards
- Edit and delete user records
- Display an initial when no image is provided
- Dark, responsive interface

## Stack

- Node.js and Express
- MongoDB and Mongoose
- EJS templates
- Tailwind CSS

## Run locally

### Prerequisites

- Node.js and npm
- MongoDB running locally on the default port, `27017`

### Setup

```bash
git clone https://github.com/2432594pushpendra-creator/user-crud-app.git
cd user-crud-app
npm install
node index.js
```

Open <http://localhost:3000>.

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Show the user form |
| POST | `/create` | Create a user |
| GET | `/read` | List users |
| GET | `/edit/:id` | Show the edit form |
| POST | `/update/:id` | Update a user |
| GET | `/delete/:id` | Delete a user |

This is a learning project, not a production-ready user-management service. The delete route currently uses GET; use a state-changing HTTP method and add authorization before deploying publicly.

## Author

Pushpendra Singh · [GitHub](https://github.com/2432594pushpendra-creator)
