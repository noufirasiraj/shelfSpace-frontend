import React, { useState } from "react";

function BookForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author || !genre) return;
    onSubmit({ title, author, genre });
    setTitle(""); setAuthor(""); setGenre("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        placeholder="Title"
        className="form-control mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Author"
        className="form-control mb-2"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <input
        type="text"
        placeholder="Genre"
        className="form-control mb-2"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <button className="btn btn-primary w-100">Add Book</button>
    </form>
  );
}

export default BookForm;
