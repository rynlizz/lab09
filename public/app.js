async function loadBooks() {
  // TODO 13: fetch("/books") and convert to JSON
  // challenge search: support ?q=
  const q = document.getElementById("search")?.value?.trim() || "";
  const url = q ? `/books?q=${encodeURIComponent(q)}` : "/books";

  const res = await fetch(url);
  const books = await res.json();

  // TODO 14: render books into #book-list
  // challenge delete: show delete button in each row
  const listEl = document.getElementById("book-list");
  listEl.innerHTML = books
    .map(
      (b) => `
        <div class="book-item">
          <span>${b.bookNo}. ${b.bookName}</span>
          <button class="delete-btn" data-id="${b.bookNo}">Delete</button>
        </div>
      `
    )
    .join("");

  // challenge delete: bind events
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      await fetch(`/books/${id}`, { method: "DELETE" });
      await loadBooks();
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadBooks();

  // challenge search: live search
  const searchEl = document.getElementById("search");
  if (searchEl) {
    searchEl.addEventListener("input", () => loadBooks());
  }
});

