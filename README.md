# User CRUD App

A simple user management app built with **Node.js, Express, MongoDB and EJS**. You can add users, view them as cards, edit their details and delete them.

## Features

- **Create** – add a user with a name, email and image URL
- **Read** – see all users as cards with their image
- **Update** – edit any user's details
- **Delete** – remove a user
- Dark UI styled with Tailwind CSS
- Shows the first letter of the name when a user has no image

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- EJS (templating)
- Tailwind CSS

## Project Structure

```
practice/
├── model/
│   └── user.js        # Mongoose user schema
├── views/
│   ├── index.ejs      # Add user form
│   ├── read.ejs       # All users page
│   └── edit.ejs       # Edit user form
├── public/            # Static files
├── index.js           # Express server and routes
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) running locally on port `27017`

### Installation

```bash
git clone https://github.com/2432594pushpendra-creator/user-crud-app.git
cd user-crud-app
npm install
```

### Run the app

```bash
node index.js
```

Then open **http://localhost:3000** in your browser.

## Routes

| Method | Route          | Description                 |
|--------|----------------|-----------------------------|
| GET    | `/`            | Add user form               |
| POST   | `/create`      | Save a new user             |
| GET    | `/read`        | Show all users              |
| GET    | `/edit/:id`    | Show edit form for a user   |
| POST   | `/update/:id`  | Save changes to a user      |
| GET    | `/delete/:id`  | Delete a user               |

## Author

**Pushpendra** – [GitHub](https://github.com/2432594pushpendra-creator)