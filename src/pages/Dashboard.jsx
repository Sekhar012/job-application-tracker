import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import Applications from "./Applications";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterSource, setFilterSource] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const statusLabels = ["Applied", "Interview", "Offer", "Rejected"];

  // Filtering
  const filteredApps = applications
    .filter((app) => app.company.toLowerCase().includes(search.toLowerCase()))
    .filter((app) => (filterStatus ? app.status === filterStatus : true))
    .filter((app) => (filterSource ? app.source === filterSource : true))
    .sort((a, b) =>
      sortBy === "company" ? a.company.localeCompare(b.company) : new Date(b.date) - new Date(a.date)
    );

  const totalPages = Math.ceil(filteredApps.length / pageSize);
  const paginatedApps = filteredApps.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Stats
  const statusCounts = statusLabels.map(
    (status) => applications.filter((app) => app.status === status).length
  );

  const sourceCountsMap = {};
  applications.forEach((app) => {
    sourceCountsMap[app.source] = (sourceCountsMap[app.source] || 0) + 1;
  });
  const sourceLabels = Object.keys(sourceCountsMap);
  const sourceData = Object.values(sourceCountsMap);

  // Pie chart
  const pieData = {
    labels: statusLabels,
    datasets: [{ data: statusCounts, backgroundColor: ["#0d6efd", "#ffc107", "#198754", "#dc3545"] }],
  };

  // Bar chart
  const barData = {
    labels: sourceLabels,
    datasets: [{ label: "Applications per Source", data: sourceData, backgroundColor: "#6f42c1" }],
  };

  const handleExportCSV = () => {
    const headers = ["Company", "Role", "Date", "Location", "Source", "Status", "Notes"];
    const rows = applications.map((app) => [app.company, app.role, app.date, app.location, app.source, app.status, app.notes]);
    const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "applications.csv");
    link.click();
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📊 Dashboard</h2>
        <button className="btn btn-success" onClick={handleExportCSV}>⬇ Export CSV</button>
      </div>

      {/* Stats */}
      <div className="card mb-4">
        <div className="card-body d-flex justify-content-between">
          <div className="text-center flex-fill">
            <h6 className="text-muted">Total Applications</h6>
            <h4>{applications.length}</h4>
          </div>
          {statusLabels.map((status, i) => (
            <div key={status} className="text-center flex-fill">
              <h6 className="text-muted">{status}</h6>
              <h5>{statusCounts[i]}</h5>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="text-center">Status Distribution</h5>
              <Pie data={pieData} />
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="text-center">Applications per Source</h5>
              <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="d-flex gap-3 mb-3 flex-wrap">
        <input type="text" className="form-control w-25" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="form-select w-25" onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">Filter Status</option>
          {statusLabels.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className="form-select w-25" onChange={(e) => setFilterSource(e.target.value)}>
          <option value="">Filter Source</option>
          {sourceLabels.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className="form-select w-25" onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="company">Sort by Company</option>
        </select>
      </div>

      {/* Applications Table */}
      <Applications onDataChange={setApplications} />

      {/* Pagination */}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <button className="btn btn-secondary" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>Previous</button>
        <span>Page {currentPage} of {totalPages}</span>
        <button className="btn btn-secondary" disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
};

export default Dashboard;
