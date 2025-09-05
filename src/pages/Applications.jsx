import React, { useState, useEffect } from "react";

const Applications = ({ onDataChange }) => {
  const [applications, setApplications] = useState([]);

  // Load jobs from localStorage
  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const jobsWithId = storedJobs.map((job, index) => ({ id: index + 1, ...job }));
    setApplications(jobsWithId);
    onDataChange && onDataChange(jobsWithId); // send to parent
  }, [onDataChange]);

  const handleStatusChange = (id, newStatus) => {
    const updatedApps = applications.map((app) =>
      app.id === id ? { ...app, status: newStatus } : app
    );
    setApplications(updatedApps);
    localStorage.setItem("jobs", JSON.stringify(updatedApps));
    onDataChange && onDataChange(updatedApps);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      const updatedApps = applications.filter((app) => app.id !== id);
      setApplications(updatedApps);
      localStorage.setItem("jobs", JSON.stringify(updatedApps));
      onDataChange && onDataChange(updatedApps);
    }
  };

  return (
    <div className="table-responsive mt-3">
      <table className="table table-bordered table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Date</th>
            <th>Location</th>
            <th>Source</th>
            <th>Status</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center py-3">
                No applications added yet
              </td>
            </tr>
          ) : (
            applications.map((app) => (
              <tr key={app.id}>
                <td>{app.company}</td>
                <td>{app.role}</td>
                <td>{app.date}</td>
                <td>{app.location}</td>
                <td>{app.source}</td>
                <td>
                  <select
                    className="form-select form-select-sm"
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
                <td>{app.notes}</td>
                <td>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(app.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Applications;
