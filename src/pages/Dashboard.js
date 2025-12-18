import { useContext } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";
import { CategoryContext } from "../context/CategoryContext";
import BooksChart from "../components/BooksChart";
import BooksPieChart from "../components/BooksPieChart";
import CategoryChart from "../components/CategoryChart";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { categories } = useContext(CategoryContext);

  // PROTECT ROUTE
  if (!user) {
    return <Navigate to="/login" />;
  }

  // USER BOOKS
  const books =
    JSON.parse(localStorage.getItem(`books_${user.id}`)) || [];
  
  const totalBooks = books.length;
  const totalPrice = books.reduce(
    (sum, book) => sum + Number(book.price),
    0
  );

  return (
    <>
      <Navbar />
      {/* PAGE WRAPPER */}
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 text-gray-800 dark:text-gray-100">
        {/* HEADER */}
        <h2 className="text-2xl font-semibold mb-6">Welcome, {user.name} 📚</h2>
        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-gray-500 dark:text-gray-400">Total Books</h3>
            <p className="text-3xl font-bold text-indigo-600">{totalBooks}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-gray-500 dark:text-gray-400">Total Value</h3>
            <p className="text-3xl font-bold text-green-600">₹ {totalPrice}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-gray-500 dark:text-gray-400">User</h3>
            <p className="text-lg font-semibold">{user.name}</p>
            <p className="text-sm">{user.email}</p>
          </div>
        </div>
        {/* CHARTS SECTION */}
        {books.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">Add books to see analytics 📊</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <BooksChart books={books} />
            <BooksPieChart books={books} />
          </div>
        )}

        {/* CATEGORY ANALYTICS */}
        {categories.length > 0 && books.length > 0 && (
          <div className="max-w-md">
            <CategoryChart books={books} categories={categories} />
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;

