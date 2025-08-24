import React, { useEffect, useState } from "react";
import { getBooks, addBook, deleteBook } from "../services/books";
import BookForm from "../components/BookForm";

function Library() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    setBooks(await getBooks());
  };

  const handleAdd = async (book) => {
    await addBook(book);
    loadBooks();
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    loadBooks();
  };

  return (
    <div className="container my-5">
      {/* Page Header */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">📚 My Library</h2>
        <p className="text-muted">Manage your collection of books easily</p>
      </div>

      {/* Add Book Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title text-secondary">➕ Add a New Book</h5>
          <BookForm onSubmit={handleAdd} />
        </div>
      </div>

      {/* Book List */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-secondary mb-3">📖 Book Collection</h5>
          {books.length === 0 ? (
            <p className="text-muted">No books added yet. Start by adding one above!</p>
          ) : (
            <ul className="list-group">
              {books.map((b) => (
                <li
                  key={b.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <span className="fw-bold">{b.title}</span>{" "}
                    <span className="text-muted">by {b.author}</span>{" "}
                    <span className="badge bg-info text-dark ms-2">{b.genre}</span>
                  </div>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(b.id)}
                  >
                    ❌ Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Library;
