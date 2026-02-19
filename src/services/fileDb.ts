import fs from "fs";
import path from "path";
import { Book, DbShape } from "../models/Book";

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1
function readDb(): DbShape {
  const dataDir = path.dirname(dbPath);

  // create folder if missing
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // create file if missing
  if (!fs.existsSync(dbPath)) {
    const initDb: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initDb, null, 2), "utf-8");
    return initDb;
  }

  const text = fs.readFileSync(dbPath, "utf-8").trim();

  // if file empty, reset to valid shape
  if (!text) {
    const initDb: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initDb, null, 2), "utf-8");
    return initDb;
  }

  return JSON.parse(text) as DbShape;
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  const dataDir = path.dirname(dbPath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
     return readDb().books;
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  // - find max bookNo
  // - create newBook { bookNo: max+1, bookName }
  // - push, write db
  // - return newBook
  const name = (bookName ?? "").trim();
  if (!name) {
    
    throw new Error("bookName is required");
  }

  const db = readDb();

  const maxNo =
    db.books.length === 0 ? 0 : Math.max(...db.books.map((b) => b.bookNo));

  const newBook: Book = { bookNo: maxNo + 1, bookName: name };

  db.books.push(newBook);
  writeDb(db);

  return newBook;
}

  //Challenge Delete

export function deleteBook(bookNo: number): boolean {
  const db = readDb();
  const before = db.books.length;

  db.books = db.books.filter((b) => b.bookNo !== bookNo);

  if (db.books.length === before) return false; // not found

  writeDb(db);
  return true;
}