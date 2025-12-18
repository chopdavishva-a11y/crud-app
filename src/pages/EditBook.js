import { useContext, useState, useEffect } from "react";
import { BookContext } from "../context/BookContext";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const EditBook = () => {
  const { books } = useContext(BookContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    price: "",
  });
  useEffect(() => {
    const book = books.find((b) => b.id === Number(id));
    if (book) setForm(book);
  }, [id, books]);
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedBooks = books.map((b) =>
      b.id === Number(id) ? { ...form, id: Number(id) } : b
    );
    localStorage.setItem(
      `books_${JSON.parse(localStorage.getItem("currentUser")).id}`,
      JSON.stringify(updatedBooks)
    );
    navigate("/books");
  };
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow w-full max-w-md space-y-4">
          <h2 className="text-2xl font-bold text-center">Edit Book</h2>
          <input name="title" value={form.title} onChange={handleChange} className="w-full px-4 py-2 border rounded"/>
          <input name="author" value={form.author} onChange={handleChange} className="w-full px-4 py-2 border rounded"/>
          <input name="price" value={form.price} onChange={handleChange} type="number" className="w-full px-4 py-2 border rounded"/>
          <button className="w-full bg-indigo-600 text-white py-2 rounded">Update Book</button>
        </form>
      </div>
    </>
  );
};

export default EditBook;
