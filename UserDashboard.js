import { useEffect, useState, useCallback } from "react";
import API from "../../api"; // axios instance with baseURL
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

function UserDashboard() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Fetch books (with optional search)
  const fetchBooks = useCallback(
    async (searchQuery = "") => {
      try {
        setLoading(true);
        const res = await API.get("/books", { params: { search: searchQuery } });

        const fetchedBooks = res.data.books || [];
        setBooks(fetchedBooks);

        // initialize quantities
        setQuantities((prev) => {
          const newQty = { ...prev };
          fetchedBooks.forEach((b) => {
            if (!(b._id in newQty)) newQty[b._id] = 1;
          });
          return newQty;
        });
      } catch (err) {
        console.error("Error fetching books:", err);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // ✅ Add to cart
  const addToCart = async (bookId) => {
    try {
      const qty = quantities[bookId] || 1;
      await API.post(
        "/cart",
        { book_id: bookId, quantity: qty },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      alert("Book added to cart ✅");
    } catch (err) {
      console.error("Add to cart failed:", err);
      alert("Failed to add to cart");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="header">
        <h1>Welcome, {user?.name} 🎉</h1>
        <div>
          <button onClick={() => navigate("/user/cart")} className="btn-cart">
            🛒 Cart
          </button>
          <button onClick={logout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="search-filter">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                fetchBooks(search);
              }
            }}
          />
          <button onClick={() => fetchBooks(search)}>Search</button>
        </div>
      </div>

      {/* Books Grid */}
      <div className="book-grid">
        {loading ? (
          <p>Loading books...</p>
        ) : books.length > 0 ? (
          books.map((book) => (
            <div className="book" key={book._id}>
              <img
                src={`http://localhost:5000${book.photo}`}
                alt={book.title}
                className="w-16 h-16 object-cover mx-auto"
              />
              <h3>{book.title}</h3>
              <p>
                <b>Author:</b> {book.author}
              </p>
              <p>
                <b>Description:</b> {book.description}
              </p>
              <p>
                <b>Available Qty:</b> {book.stock}
              </p>
              <p className="price">₹{book.price}</p>
              <div className="cart-action">
                <input
                  type="number"
                  value={quantities[book._id] || 1}
                  min="1"
                  max={book.stock}
                  onChange={(e) =>
                    setQuantities({
                      ...quantities,
                      [book._id]: parseInt(e.target.value, 10) || 1,
                    })
                  }
                />
                <button onClick={() => addToCart(book._id)}>
                  + Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-books">⚠️ No books found!</p>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;
