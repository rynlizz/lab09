import { Request, Response } from "express";
import path from "path";
import { readBooks } from "../services/fileDb";
import { addBook } from "../services/fileDb";
import { deleteBook } from "../services/fileDb";




export function homepage(req: Request, res: Response) {
  // TODO 6: Send public/index.html
  // Hint: res.sendFile(path.join(process.cwd(), "public", "index.html"));

  return res.render("home")

}

export function readingbook(req: Request, res: Response) {
  const q = String(req.query.bookName ?? "").trim().toLowerCase();
  const books = readBooks();

//   if (!q) return res.json(books);

  const filtered = books.filter((b) =>
    b.bookName.toLowerCase().includes(q)
  );

  return res.render("booklis",{filtered});


}

export function addingbook(req: Request, res: Response) {
  try {
    // TODO 8: Read bookName from req.body.bookName and validate (trim it)
    // If empty -> return res.status(400).send("bookName is required");

    const bookName = String(req.body?.bookName ?? "").trim();
    if (!bookName) {
      return res.status(400).send("bookName is required");
    }

    // TODO 9: Call addBook(bookName)

    addBook(bookName);

    // TODO 10: Redirect to "/" after success
    // Hint: return res.redirect("/");

    return res.redirect("/books");
 
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
}

export function deletingbook(req: Request, res: Response) {
  const bookNo = Number(req.params.bookNo);
  if (!Number.isFinite(bookNo)) {
    return res.status(400).send("bookNo must be a number");
  }

  const ok = deleteBook(bookNo);
  if (!ok) return res.status(404).send("Book not found");

  return res.json({ success: true });
}