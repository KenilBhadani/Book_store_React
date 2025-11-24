import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ for navigation
import "./ManageBooks.css";

const API_URL = "http://localhost:5000/api/books";

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    photo: null,
  });
  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate(); // ✅ navigation hook

  // ✅ Fetch all books
  const fetchBooks = async () => {
    try {
      const res = await axios.get(API_URL);
      setBooks(res.data.books);
    } catch (err) {
      console.error("❌ Error fetching books:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ✅ Handle form input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // ✅ Add or Update book
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        if (form[key]) formData.append(key, form[key]);
      });

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      fetchBooks();
      resetForm();
    } catch (err) {
      console.error("❌ Error saving book:", err);
    }
  };

  // ✅ Edit book
  const handleEdit = (book) => {
    setEditingId(book._id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      price: book.price,
      stock: book.stock,
      description: book.description,
      photo: null, // photo file reset
    });
  };

  // ✅ Delete book
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchBooks();
    } catch (err) {
      console.error("❌ Error deleting book:", err);
    }
  };

  // ✅ Reset form
  const resetForm = () => {
    setForm({
      title: "",
      author: "",
      category: "",
      price: "",
      stock: "",
      description: "",
      photo: null,
    });
    setEditingId(null);
  };

  return (
    <div className="p-4">
      {/* ✅ Back to Dashboard Button */}
      <div className="mb-4">
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="back-btn"
        >
          ⬅ Back to Dashboard
        </button>
      </div>

      <h2 className="text-xl font-bold mb-4">
        {editingId ? "Edit Book" : "Add Book"}
      </h2>

      {/* ✅ Add/Edit Form */}
      <form onSubmit={handleSubmit} className="space-y-2 mb-6">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="file"
          name="photo"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update Book" : "Add Book"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </form>

      {/* ✅ Books Table */}
      <h2 className="text-xl font-bold mb-2">Books List</h2>
      <table className="table-auto border-collapse border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Photo</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Author</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Stock</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book._id} className="text-center">
                <td className="border p-2">
                  <img
                    src={`http://localhost:5000${book.photo}`}
                    alt={book.title}
                    className="w-16 h-16 object-cover mx-auto"
                  />
                </td>
                <td className="border p-2">{book.title}</td>
                <td className="border p-2">{book.author}</td>
                <td className="border p-2">{book.category}</td>
                <td className="border p-2">₹{book.price}</td>
                <td className="border p-2">{book.stock}</td>
                <td className="border p-2">{book.description}</td>
                <td className="border p-2 space-x-2">
                  <button
                    onClick={() => handleEdit(book)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="p-4 text-center">
                No books found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageBooks;
