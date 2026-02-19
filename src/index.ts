import express from "express";
import path from "path";
import { addBook, readBooks, deleteBook } from "./services/fileDb";
import { homepage, readingbook, addingbook, deletingbook } from "./controllers/bookController";
import { read } from "fs";

const app = express();
const PORT = process.env.PORT || 3000;

// TODO 5: Add middleware for HTML form + JSON + static files
// - app.use(express.urlencoded({ extended: true }));
// - app.use(express.json());
// - app.use(express.static(path.join(process.cwd(), "public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.set("view engine", "ejs")
app.set("views", path.join(process.cwd(), "src", "views"))
app.use(express.static(path.join(process.cwd(), "public")))
app.use(express.urlencoded({ extended: true }))


app.get("/", homepage);
  // TODO 7: Return all books as JSON
  // Hint: const books = readBooks(); return res.json(books);

  
  // challenge search


  app.get("/books", readingbook);
  app.get("/books/search", readingbook);


app.post("/books/add", addingbook);

    //challenge Delete

app.delete("/books/:bookNo", deletingbook);





app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});

