import { useEffect, useState } from "react";
import API from "../../api"; // axios instance with baseURL
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderSuccess, setOrderSuccess] = useState("");

  // ✅ Fetch cart items
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await API.get("/cart", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCartItems(res.data.cart || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ Remove item
  const removeItem = async (bookId) => {
    try {
      await API.delete(`/cart/${bookId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCartItems(cartItems.filter((item) => item.book._id !== bookId));
    } catch (err) {
      console.error("Remove failed:", err);
      alert("❌ Failed to remove item");
    }
  };

  // ✅ Place order
  const placeOrder = async () => {
    if (cartItems.length === 0) return alert("Cart is empty!");

    try {
      // Prepare items for backend
      const items = cartItems.map((item) => ({
        book: item.book._id,
        quantity: item.quantity,
      }));

      await API.post(
        "/orders",
        { items },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      setOrderSuccess("🎉 Order placed successfully!");
      setCartItems([]); // clear cart
    } catch (err) {
      console.error("Order failed:", err);
      alert("❌ Failed to place order");
    }
  };

  // ✅ Calculate grand total
  const grandTotal = cartItems.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>

      {orderSuccess && <p style={{ color: "green", fontWeight: "bold" }}>{orderSuccess}</p>}

      {loading ? (
        <p>Loading cart...</p>
      ) : cartItems.length > 0 ? (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Price (₹)</th>
                <th>Quantity</th>
                <th>Total (₹)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.book._id}>
                  <td>{item.book.title}</td>
                  <td>{item.book.price}</td>
                  <td>{item.quantity}</td>
                  <td>{item.book.price * item.quantity}</td>
                  <td>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeItem(item.book._id)}
                    >
                      ❌ Remove
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan="3">
                  <b>Grand Total</b>
                </td>
                <td colSpan="2">
                  <b>₹{grandTotal}</b>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="cart-actions">
            <button className="btn btn-success" onClick={placeOrder}>
              ✅ Proceed to Checkout
            </button>
            <button
              className="btn btn-back"
              onClick={() => navigate("/user/dashboard")}
            >
              ⬅ Back to Dashboard
            </button>
          </div>
        </>
      ) : (
        <div>
          <p>Your cart is empty.</p>
          <button
            className="btn btn-back"
            onClick={() => navigate("/user/dashboard")}
          >
            ⬅ Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
