import { useContext, useState } from "react";
import { BookContext } from "../context/BookContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { CategoryContext } from "../context/CategoryContext";
const AddBook = () => {
  const { addBook } = useContext(BookContext);
  const navigate = useNavigate();
  const { categories } = useContext(CategoryContext);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    addBook(form);
    navigate("/books");
  };

  return (
    <>
      {/* Navbar always standalone */}
      <Navbar />
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-8 
        rounded-xl shadow-lg w-full max-w-md space-y-4">
          <h2 className="text-2xl font-bold text-center">Add Book</h2>
          <input name="title" placeholder="Book Title" onChange={handleChange} className="w-full px-4 py-2 border rounded bg-white
          dark:bg-gray-700 dark:text-white" required/>
          <input name="author" placeholder="Author" onChange={handleChange} className="w-full px-4 py-2 border rounded bg-white
          dark:bg-gray-700 dark:text-white" required/>
          <select name="categoryId" onChange={handleChange} className="w-full px-4 py-2 border rounded bg-white dark:bg-gray-700
          dark:text-white" required>
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <input name="price" placeholder="Price" type="number" onChange={handleChange} className="w-full px-4 py-2 border rounded"
            required/>
          <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Save Book</button>
        </form>
      </div>
    </>
  );
};

export default AddBook;
