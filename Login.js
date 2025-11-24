import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import API from "../../api"; // axios instance
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      // ✅ Correct API call
      const res = await API.post("/auth/login", { email, password });
      console.log("Login response:", res.data);

      // ✅ Correct response destructuring
      const { token, user } = res.data;
      const { id, name, email: userEmail, role } = user;

      // ✅ Save login details
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify({ id, name, email: userEmail, role }));
      localStorage.setItem("role", role);
      localStorage.setItem("name", name);

      // ✅ Redirect based on role
      if (role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      setServerError(msg);

      // 👇 Auto-redirect if not registered
      if (msg.includes("Invalid email")) {
        setTimeout(() => {
          navigate("/register");
        }, 2000);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login</h2>
        <p>Welcome back! Please login to continue.</p>

        {serverError && <div className="error-text">{serverError}</div>}

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              className={errors.email ? "input-error" : ""}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {/* Password Field */}
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              className={errors.password ? "input-error" : ""}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <span className="error-text">{errors.password}</span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn w-100">
            Login
          </button>
        </form>

        <div className="extra-text">
          Don’t have an account?{" "}
          <Link to="/register" className="link">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
