import api from "./api";

// GET all books
export const getBooks = async () => {
  const res = await api.get("/books");
  return res.data;
};

// ADD a new book
export const addBook = async (book) => {
  const res = await api.post("/books", book);
  return res.data;
};

// UPDATE a book
export const updateBook = async (id, book) => {
  const res = await api.put(`/books/${id}`, book);
  return res.data;
};

// DELETE a book
export const deleteBook = async (id) => {
  await api.delete(`/books/${id}`);
};
