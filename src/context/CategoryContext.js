import { createContext, useEffect, useState } from "react";

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

  // LOAD FROM LOCALSTORAGE
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("categories")) || [];
    setCategories(stored);
  }, []);

  // SAVE HELPER
  const save = (data) => {
    setCategories(data);
    localStorage.setItem(
      "categories",
      JSON.stringify(data)
    );
  };

  // ADD
  const addCategory = (name) => {
    const newCategory = {
      id: Date.now(),
      name,
    };
    save([...categories, newCategory]);
  };

  // DELETE
  const deleteCategory = (id) => {
    const filtered = categories.filter(
      (cat) => cat.id !== id
    );
    save(filtered);
  };

  // UPDATE (STEP 4.1)
  const updateCategory = (id, name) => {
    const updated = categories.map((cat) =>
      cat.id === id ? { ...cat, name } : cat
    );
    save(updated);
  };

  return (
    <CategoryContext.Provider value={{categories, addCategory, deleteCategory, updateCategory, }}>
      {children}
    </CategoryContext.Provider>
  );
};

