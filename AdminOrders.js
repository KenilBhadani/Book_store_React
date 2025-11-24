import { useEffect, useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";
import "./AdminOrders.css";

function AdminOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await API.get("/orders", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        // Defensive: ensure we always store an array
        setOrders(Array.isArray(res?.data?.orders) ? res.data.orders : []);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const formatCurrency = (num) => {
    const n = Number(num) || 0;
    return n.toLocaleString("en-IN");
  };

  if (loading) {
    return (
      <div className="admin-orders-container">
        <h2>📦 All Orders</h2>
        <p>Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="admin-orders-container">
      <h2>📦 All Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => {
          // Defensive: some orders may miss user or createdAt etc.
          const userName = order?.user?.name ?? "Unknown user";
          const userEmail = order?.user?.email ?? "Unknown email";
          const placedOn = order?.createdAt ? new Date(order.createdAt).toLocaleString() : "Unknown date";
          const totalAmount = order?.totalAmount ?? "0";

          return (
            <div key={order?._id ?? Math.random()} className="order-card">
              <h3>Order ID: {order?._id ?? "N/A"}</h3>
              <p>
                User: {userName} ({userEmail})
              </p>
              <p>Placed on: {placedOn}</p>
              <p>
                Total Amount: <b>₹{formatCurrency(totalAmount)}</b>
              </p>

              <h4>Books:</h4>
              {Array.isArray(order?.items) && order.items.length > 0 ? (
                <ul>
                  {order.items.map((item, idx) => {
                    // item.book may be null — handle that
                    const book = item?.book ?? null;
                    const bookTitle = book?.title ?? (typeof item === "string" ? item : "Unknown book");
                    const bookId = book?._id ?? item?._id ?? item?.book ?? `index-${idx}`;
                    const bookPrice = book?.price ?? item?.price ?? 0;
                    const quantity = item?.quantity ?? 1;

                    if (!book) {
                      // Helpful debug output so you can inspect server data for missing book references
                      console.warn("Order item has no book populated:", {
                        orderId: order?._id,
                        item,
                        idx,
                      });
                    }

                    return (
                      <li key={bookId}>
                        {bookTitle} x {quantity} (₹{formatCurrency(bookPrice * quantity)})
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p>No items in this order.</p>
              )}
            </div>
          );
        })
      )}

      <button className="btn-back" onClick={() => navigate("/admin/dashboard")}>
        ⬅ Back to Dashboard
      </button>
    </div>
  );
}

export default AdminOrders;
