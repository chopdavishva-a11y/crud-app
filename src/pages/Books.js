import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { BookContext } from "../context/BookContext";
import { CategoryContext } from "../context/CategoryContext";

const Books = () => {
  const { books, deleteBook } = useContext(BookContext);
  const { categories } = useContext(CategoryContext);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  //  SEARCH + CATEGORY FILTER LOGIC
  const filteredBooks = books.filter((book) => {
    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
    selectedCategory === "" ||
    book.categoryId === selectedCategory;

    return matchSearch && matchCategory;
  });

  // GET CATEGORY NAME
  const getCategoryName = (id) => {
    if (!id || categories.length === 0) return "Unknown";
    return categories.find((c) => c.id === id)?.name || "Unknown";
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 text-gray-800 dark:text-gray-100">
        <h2 className="text-2xl font-bold mb-6">My Books</h2>
        <input type="text" placeholder="Search by title or author..." value={search} onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/4 px-4 py-2 border rounded mb-4 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100
        placeholder-gray-400 dark:placeholder-gray-300 mr-10"/>
        {/* CATEGORY FILTER */}
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full md:w-1/4 px-4 py-2 border rounded mb-6 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100">
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {/* BOOK LIST */}
        {filteredBooks.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No books found 📭</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <div key={book.id} className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-4 rounded shadow">
                <h3 className="font-bold text-lg">{book.title}</h3>
                <p className="text-sm opacity-80">Author: {book.author} </p>
                <p className="text-sm opacity-80">Category: {getCategoryName(book.categoryId)} </p>
                <p className="mt-2 font-semibold">₹ {book.price}</p>
                <div className="mt-3 flex gap-4 text-sm">
                  <Link to={`/edit-book/${book.id}`} className="text-indigo-500 hover:underline">Edit</Link>
                  <button onClick={() => {
                    if (
                      window.confirm("Are you sure you want to delete this book?")
                      ) {
                        deleteBook(book.id);
                      }
                    }}className="text-red-500 hover:underline">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Books;
