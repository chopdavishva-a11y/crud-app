import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-indigo-600 dark:bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">📚 Bookstore</h1>

      <div className="flex items-center gap-4">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/books" className="hover:underline">Books</Link>
        <Link to="/add-book" className="hover:underline">Add Book</Link>
        <Link to="/categories">Categories</Link>
        {/* 🌙 DARK MODE BUTTON */}
        <button onClick={toggleTheme} className="bg-white dark:bg-gray-700 text-indigo-600 dark:text-white px-3 py-1 
        rounded text-sm">
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
        <span className="text-sm">Hi, {user?.name}</span>
        <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded text-sm hover:bg-red-600">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
