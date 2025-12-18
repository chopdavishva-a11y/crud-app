import { createContext, useEffect, useState } from "react";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const storageKey = user ? `books_${user.id}` : null;

  const [books, setBooks] = useState([]);

  useEffect(() => {
    if (storageKey) {
      const storedBooks = JSON.parse(localStorage.getItem(storageKey)) || [];
      setBooks(storedBooks);
    }
  }, [storageKey]);

  const saveBooks = (data) => {
    setBooks(data);
    localStorage.setItem(storageKey, JSON.stringify(data));
  };

  const addBook = (book) => {
    const newBook = { ...book, id: Date.now() };
    saveBooks([...books, newBook]);
  };

  const deleteBook = (id) => {
    saveBooks(books.filter((b) => b.id !== id));
  };

  return (
    <BookContext.Provider value={{ books, addBook, deleteBook }}>
      {children}
    </BookContext.Provider>
  );
};
