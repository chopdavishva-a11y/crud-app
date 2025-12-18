import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const res = signup(form.name, form.email, form.password);

    if (res.success) {
      navigate("/login");
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600
    dark:from-gray-900 dark:to-gray-800">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center">Create Account</h2>
        <input name="name" placeholder="Full Name" onChange={handleChange} className="w-full px-4 py-2 border rounded
        dark:bg-gray-700" required/>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full px-4 py-2 border rounded
        dark:bg-gray-700" required/>
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full px-4 py-2 border 
        rounded dark:bg-gray-700" required/>
        <button className="w-full bg-indigo-600 text-white py-2 rounded">Signup</button>
        <p className="text-center text-sm">Already have an account?{" "}
          <Link to="/login" className="text-indigo-500">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
