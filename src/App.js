import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import ProtectedRoute from "./components/ProtectedRoute";
import EditBook from "./pages/EditBook";
import Categories from "./pages/Categories";
function App() {
  return (
    <BrowserRouter basename="/crud-app">
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>}/>
        <Route path="/books" element={<ProtectedRoute> <Books /> </ProtectedRoute>}/>
        <Route path="/categories" element={<ProtectedRoute> <Categories /> </ProtectedRoute>}/>
        <Route path="/add-book" element={<ProtectedRoute> <AddBook /></ProtectedRoute>}/>
        <Route path="/edit-book/:id" element={<ProtectedRoute> <EditBook /> </ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
