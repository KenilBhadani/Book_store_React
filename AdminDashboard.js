import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);

  // ✅ Load admin info from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userObj = JSON.parse(storedUser);
      if (userObj.role === "admin") {
        setAdmin(userObj);
      } else {
        navigate("/user/dashboard"); // if not admin, redirect to user dashboard
      }
    } else {
      navigate("/login"); // if not logged in, go to login
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          background: "#1e293b",
          color: "white",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2 style={{ marginBottom: "2rem", fontSize: "20px", borderBottom: "1px solid #475569", paddingBottom: "10px" }}>
            📚 Admin Dashboard
          </h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>
              <button onClick={() => navigate("/admin/manage-books")} style={btnStyle}>
                📖 Manage Books
              </button>
            </li>
            <li>
            <button onClick={() => navigate("/admin/manage-users")} style={btnStyle}>
                   👥 Manage Users
                </button>

            </li>
            <li>
              <button onClick={() => navigate("/admin/manage-order")} style={btnStyle}className="btn-orders">
  📦 Order List
</button>

            </li>
          </ul>
        </div>

        {/* ✅ Logout Button */}
        <button onClick={handleLogout} style={logoutBtn}>
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "2rem", background: "#f8fafc" }}>
        {admin ? (
          <>
            <h2 style={{ fontSize: "24px", marginBottom: "1rem" }}>
              Welcome, <span style={{ color: "#2563eb" }}>{admin.name}</span> 👋
            </h2>
            <p style={{ fontSize: "16px", color: "#475569" }}>
              You are logged in as <b>{admin.role}</b>.
            </p>
            <p style={{ marginTop: "10px", color: "#64748b" }}>
              Select an option from the menu to manage the system.
            </p>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </main>
    </div>
  );
}

const btnStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "8px 0",
  textAlign: "left",
  border: "none",
  borderRadius: "6px",
  background: "#334155",
  color: "white",
  cursor: "pointer",
  fontSize: "16px",
  transition: "all 0.3s ease",
};

const logoutBtn = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "6px",
  background: "#ef4444",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

export default AdminDashboard;
