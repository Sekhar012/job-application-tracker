import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  // ✅ Theme state
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // ✅ Apply theme to <body>
  useEffect(() => {
    document.body.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      {/* ✅ Super Header */}
      <div
        className="text-white text-center py-2 fw-semibold"
        style={{
          background: "linear-gradient(90deg, #28a745, #ffc107)", // green + yellow
        }}
      >
        🚀 Job Tracker – Manage Your Applications Smartly
      </div>

      {/* ✅ Main Navbar */}
      <div className="container mt-3">
        <nav className="navbar navbar-expand-lg bg-body shadow rounded-4 px-3 py-2">
          {/* Logo + Brand */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <div
              className="bg-primary text-white fw-bold rounded-circle d-flex align-items-center justify-content-center me-2 shadow"
              style={{ width: "40px", height: "40px" }}
            >
              J
            </div>
            <span className="fw-bold fs-5">Job Tracker</span>
          </Link>

          {/* Toggle Button for Mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Links */}
          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarNav"
          >
            <ul className="navbar-nav gap-3 fw-semibold">
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link px-3 rounded-3 ${
                      isActive ? "bg-primary text-white shadow-sm" : "text-secondary"
                    }`
                  }
                  to="/Home"
                >
                  🏠 Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link px-3 rounded-3 ${
                      isActive ? "bg-success text-white shadow-sm" : "text-secondary"
                    }`
                  }
                  to="/Addjob"
                >
                  ➕ Add Job
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link px-3 rounded-3 ${
                      isActive ? "bg-warning text-dark shadow-sm" : "text-secondary"
                    }`
                  }
                  to="/Applications"
                >
                  📂 Applications
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link px-3 rounded-3 ${
                      isActive ? "bg-info text-white shadow-sm" : "text-secondary"
                    }`
                  }
                  to="/Dashboard"
                >
                  📊 Dashboard
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="d-flex gap-2">
            {/* ✅ Theme Toggle */}
            <button
              className="btn btn-outline-secondary btn-sm fw-semibold"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>

            {/* Login Button */}
       <NavLink to ="/Login"><button className="btn btn-primary px-3 fw-medium shadow-sm">
              Login
            </button>
            </NavLink>
 
          </div>
        </nav>
      </div>
    </>
  );
}
