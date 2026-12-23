# Movies Web App with Login and Docker

Node.js + Express.js + MongoDB (Mongoose) + EJS (MVC), with authentication (register / login / logout),
authorization (user vs admin) and Docker Compose (two containers: `app` and `mongo`).

## Structure

```
movies-app/
|-- src/
|   |-- models/        # Movie.js, User.js
|   |-- controllers/   # movieController.js, authController.js
|   |-- routes/        # movieRoutes.js, authRoutes.js
|   |-- middleware/    # auth.js (isLoggedIn, isAdmin)
|   |-- views/         # index, add, edit, stats, register, login, error
|   |-- public/        # style.css
|   `-- index.js
|-- Dockerfile
|-- docker-compose.yml
|-- .dockerignore
|-- .gitignore
`-- package.json
```

## Routes

| Method | Route        | Who        | Action                                   |
|--------|--------------|------------|------------------------------------------|
| GET    | /register    | Anyone     | Register form                            |
| POST   | /register    | Anyone     | Hash password, save user, go to /login   |
| GET    | /login       | Anyone     | Login form                               |
| POST   | /login       | Anyone     | Check email + password, save session     |
| POST   | /logout      | Anyone     | End session, go to /login                |
| GET    | /            | Logged in  | All movies                               |
| GET    | /stats       | Logged in  | Count + average rating per genre (aggregation) |
| GET    | /add         | Admin      | Add form                                 |
| POST   | /add         | Admin      | Save movie                               |
| GET    | /edit/:id    | Admin      | Edit form                                |
| PUT    | /edit/:id    | Admin      | Update movie                             |
| DELETE | /delete/:id  | Admin      | Delete movie                             |

## Database (MongoDB Atlas)

Copy `.env.example` to `.env` and put your MongoDB Atlas connection string in `MONGO_URL`
(database name `moviesDB`). Docker Compose reads it from `.env` and passes it to the `app` container.
If `MONGO_URL` is not set, the app falls back to the local `mongo` container (`mongodb://mongo:27017/moviesDB`).

## Run with Docker

```bash
docker compose up -d --build
```

Open http://localhost:3000, register, then make yourself an admin (mongosh inside the mongo container, connected to Atlas):

```bash
docker compose exec mongo mongosh "<your Atlas MONGO_URL>" --eval 'db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })'
```

Log out and log in again to get the admin role.

Stop and start again (data stays in the `mongo-data` volume):

```bash
docker compose down
docker compose up -d
```
