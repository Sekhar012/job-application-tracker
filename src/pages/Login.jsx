import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user)); // Save logged-in user
      setError("");
      alert(`✅ Welcome back, ${user.name}!`);
      navigate("/dashboard"); // Redirect to Dashboard
    } else {
      setError("❌ Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow rounded-4 p-4" style={{ width: "400px" }}>
        {/* Header */}
        <div className="text-center mb-4">
          <h3 className="fw-bold text-primary">Job Tracker</h3>
          <p className="text-muted">Login to manage your applications</p>
        </div>

        {/* Error Alert */}
        {error && <div className="alert alert-danger text-center">{error}</div>}

        {/* Form */}
        <form onSubmit={handleLogin}>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn btn-primary w-100 fw-bold shadow-sm"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-3">
          <p className="text-muted small">
            Don’t have an account?{" "}
            <Link to="/signup" className="fw-semibold text-primary">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
