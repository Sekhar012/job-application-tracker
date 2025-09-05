

import React, { useState } from "react";

const AddJob = () => {
  const [job, setJob] = useState({
    company: "",
    role: "",
    date: "",
    location: "",
    source: "",
    status: "",
    notes: "",
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setJob({ ...job, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    const newJob = { id: storedJobs.length + 1, ...job };
    storedJobs.push(newJob);
    localStorage.setItem("jobs", JSON.stringify(storedJobs));
    alert("✅ Job Application Saved!");

    // Reset form
    setJob({
      company: "",
      role: "",
      date: "",
      location: "",
      source: "",
      status: "",
      notes: "",
    });
  };

  return (
    <div className="container my-4">
      <div className="card shadow rounded-4 border-0">
        <div className="card-body p-4">
          <h3 className="fw-bold mb-3">Add Job Application</h3>
          <form onSubmit={handleSubmit} className="row g-3">
            {/* Company */}
            <div className="col-md-6">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                className="form-control rounded-3"
                name="company"
                value={job.company}
                onChange={handleChange}
                required
              />
            </div>
            {/* Role */}
            <div className="col-md-6">
              <label className="form-label">Job Role</label>
              <input
                type="text"
                className="form-control rounded-3"
                name="role"
                value={job.role}
                onChange={handleChange}
                required
              />
            </div>
            {/* Date */}
            <div className="col-md-6">
              <label className="form-label">Application Date</label>
              <input
                type="date"
                className="form-control rounded-3"
                name="date"
                value={job.date}
                onChange={handleChange}
                required
              />
            </div>
            {/* Location */}
            <div className="col-md-6">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-control rounded-3"
                name="location"
                value={job.location}
                onChange={handleChange}
              />
            </div>
            {/* Source */}
            <div className="col-md-6">
              <label className="form-label">Job Source</label>
              <select
                className="form-select rounded-3"
                name="source"
                value={job.source}
                onChange={handleChange}
                required
              >
                <option value="">Select Source</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Indeed">Indeed</option>
                <option value="Company Site">Company Site</option>
                <option value="Referral">Referral</option>
              </select>
            </div>
            {/* Status */}
            <div className="col-md-6">
              <label className="form-label">Status</label>
              <select
                className="form-select rounded-3"
                name="status"
                value={job.status}
                onChange={handleChange}
                required
              >
                <option value="">Select Status</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            {/* Notes */}
            <div className="col-12">
              <label className="form-label">Notes</label>
              <textarea
                className="form-control rounded-3"
                name="notes"
                rows="3"
                placeholder="Salary, recruiter contact, etc."
                value={job.notes}
                onChange={handleChange}
              ></textarea>
            </div>
            {/* Submit Button */}
            <div className="col-12 text-center">
              <button
                type="submit"
                className="btn btn-primary px-4 rounded-3 fw-semibold shadow-sm"
              >
                Save Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddJob;
