# Simple Books Library Web App

Node.js + Express.js + MongoDB (Mongoose) + EJS, organized with the **MVC** pattern.

## Structure

```
books-app/
|-- models/Book.js
|-- controllers/bookController.js
|-- routes/bookRoutes.js
|-- views/ (index.ejs, add.ejs, edit.ejs)
|-- public/style.css
|-- app.js
`-- package.json
```

## Routes

| Method | Route        | Action                         |
|--------|--------------|--------------------------------|
| GET    | /            | Show all books                 |
| GET    | /add         | Show the add form              |
| POST   | /add         | Save the new book, redirect /  |
| GET    | /edit/:id    | Show the edit form             |
| PUT    | /edit/:id    | Update the book, redirect /    |
| DELETE | /delete/:id  | Delete the book, redirect /    |

## Run

```bash
cp .env.example .env   # then edit MONGO_URL
npm install
npm start
```

Copy `.env.example` to `.env` and put your MongoDB Atlas connection string in `MONGO_URL`. Open http://localhost:3000
