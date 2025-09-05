import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      {/* ✅ Hero Section */}
      <header className="bg-white text-dark text-center py-5 shadow-sm">
        <div className="container">
          <h1 className="fw-bold display-5">Welcome to Job Application Tracker</h1>
          <p className="lead mt-3">
            Manage your job applications, track statuses, and analyze progress — all in one place 🚀
          </p>
          <div className="mt-4">
            <Link
              to="/addjob"
              className="btn btn-primary btn-lg me-3 rounded-3 shadow-sm"
            >
              ➕ Add Job
            </Link>
            <Link
              to="/dashboard"
              className="btn btn-outline-primary btn-lg rounded-3 shadow-sm"
            >
              📊 View Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* ✅ Features Section */}
      <section className="container py-5 flex-grow-1">
        <h2 className="text-center fw-bold mb-4">Features</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0 rounded-4">
              <div className="card-body text-center">
                <h5 className="fw-semibold mb-2">📌 Add Job Applications</h5>
                <p className="text-muted">
                  Save details of jobs with company, role, date, and notes.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0 rounded-4">
              <div className="card-body text-center">
                <h5 className="fw-semibold mb-2">📊 Interactive Dashboard</h5>
                <p className="text-muted">
                  Track status, job sources, and get charts for better insights.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0 rounded-4">
              <div className="card-body text-center">
                <h5 className="fw-semibold mb-2">📥 Export & Manage</h5>
                <p className="text-muted">
                  Download applications as CSV, filter, sort, and manage easily.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Footer */}
      <footer className="bg-primary text-white text-center py-3 mt-auto">
        <p className="mb-0">
          © {new Date().getFullYear()} Job Tracker | Built by Rajasekhar
        </p>
      </footer>
    </div>
  );
}
