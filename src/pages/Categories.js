import { useContext, useState } from "react";
import { CategoryContext } from "../context/CategoryContext";
import Navbar from "../components/Navbar";

const Categories = () => {
  const {
    categories,
    addCategory,
    deleteCategory,
    updateCategory,
  } = useContext(CategoryContext);

  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const handleAdd = () => {
    if (!name.trim()) {
      alert("Category name required");
      return;
    }
    addCategory(name);
    setName("");
  };

  const handleSave = (id) => {
    if (!editName.trim()) {
      alert("Category name required");
      return;
    }
    updateCategory(id, editName);
    setEditId(null);
    setEditName("");
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 text-gray-800 dark:text-gray-100">
        <h2 className="text-2xl font-bold mb-6">Categories</h2>
        {/* ADD CATEGORY */}
        <div className="flex gap-2 mb-6 max-w-md">
          <input type="text" placeholder="New Category" value={name} onChange={(e) => setName(e.target.value)}
          className="flex-1 px-4 py-2 border rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"/>
          <button onClick={handleAdd} className="bg-indigo-600 text-white px-4 rounded hover:bg-indigo-700">Add</button>
        </div>
        {/* CATEGORY LIST */}
        {categories.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No categories added yet</p>
        ) : (
            <div className="space-y-3 max-w-md">
            {categories.map((cat) => (
                <div key={cat.id} className="bg-white dark:bg-gray-800 p-4 rounded shadow flex justify-between items-center">
                    {/* LEFT */}
                    {editId === cat.id ? (
                        <input value={editName} onChange={(e) => setEditName(e.target.value)} className="px-2 py-1 border rounded
                        bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"/>
                    ) : (
                        <span className="font-medium">{cat.name}</span>
                    )}
                    {/* RIGHT BUTTONS */}
                    <div className="flex gap-2">
                        {editId === cat.id ? (
                            <>
                            <button onClick={() => handleSave(cat.id)} className="text-green-600">Save</button>
                            <button onClick={() => setEditId(null)} className="text-gray-500">Cancel</button>
                            </>
                        ) : (
                            <button onClick={() => {setEditId(cat.id); setEditName(cat.name);}} className="text-indigo-500">
                            Edit</button>
                        )}
                        <button onClick={() => { if (window.confirm("Delete this category?") ) {deleteCategory(cat.id);}}} 
                        className="text-red-500">Delete</button>
                    </div>
                </div>
            ))}
            </div>
        )}
       </div>
    </>
  );
};

export default Categories;
